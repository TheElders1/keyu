import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { randomUUID } from "crypto";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { checkoutSchema } from "@/lib/validations";
import { computeOrderPricing } from "@/lib/order-pricing";
import { formatOrderNumber } from "@/lib/order-number";
import { initializeTransaction } from "@/lib/paystack";
import { site } from "@/lib/site";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  const body = await req.json();

  const parsed = checkoutSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }
  const data = parsed.data;

  const productIds = [...new Set(data.items.map((i) => i.productId))];
  const products = await prisma.product.findMany({ where: { id: { in: productIds } } });
  const productMap = new Map(products.map((p) => [p.id, p]));

  for (const item of data.items) {
    const product = productMap.get(item.productId);
    if (!product || !product.isActive) {
      return NextResponse.json({ error: `Product not found or unavailable` }, { status: 400 });
    }
    if (!product.sizes.includes(item.size) || !product.colors.includes(item.color)) {
      return NextResponse.json({ error: `${product.name}: selected size/colour not available` }, { status: 400 });
    }
    if (product.stock < item.quantity) {
      return NextResponse.json({ error: `${product.name} only has ${product.stock} in stock` }, { status: 400 });
    }
  }

  const subtotal = data.items.reduce((sum, item) => {
    const product = productMap.get(item.productId)!;
    const price = product.discountPrice ?? product.price;
    return sum + price * item.quantity;
  }, 0);

  let hasUsedFreeShipping: boolean | null = null;
  if (session?.user?.id) {
    const user = await prisma.user.findUnique({ where: { id: session.user.id } });
    hasUsedFreeShipping = user?.hasUsedFreeShipping ?? null;
  }

  const pricing = await computeOrderPricing({
    state: data.state,
    subtotal,
    discountCode: data.discountCode,
    isLoggedIn: Boolean(session?.user?.id),
    userHasUsedFreeShipping: hasUsedFreeShipping,
  });

  const order = await prisma.$transaction(async (tx) => {
    const created = await tx.order.create({
      data: {
        orderNumber: `TS-PENDING-${randomUUID().slice(0, 8)}`,
        userId: session?.user?.id,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        customerWhatsapp: data.customerWhatsapp,
        state: data.state,
        city: data.city,
        fullAddress: data.fullAddress,
        landmark: data.landmark,
        deliveryInstructions: data.deliveryInstructions,
        subtotal,
        shippingFee: pricing.shippingFee,
        discountAmount: pricing.discountAmount,
        discountCode: pricing.discountCodeValid ? data.discountCode?.trim().toUpperCase() : null,
        freeShippingApplied: pricing.freeShippingApplied,
        total: pricing.total,
        paymentMethod: data.paymentMethod,
        status: "PENDING",
        items: {
          create: data.items.map((item) => {
            const product = productMap.get(item.productId)!;
            return {
              productId: product.id,
              name: product.name,
              image: product.images[0] || "/placeholder.png",
              size: item.size,
              color: item.color,
              quantity: item.quantity,
              unitPrice: product.discountPrice ?? product.price,
            };
          }),
        },
      },
    });

    await tx.order.update({
      where: { id: created.id },
      data: { orderNumber: formatOrderNumber(created.id) },
    });

    for (const item of data.items) {
      await tx.product.update({
        where: { id: item.productId },
        data: { stock: { decrement: item.quantity } },
      });
    }

    return created;
  });

  const orderNumber = formatOrderNumber(order.id);

  if (data.paymentMethod === "MANUAL_TRANSFER") {
    return NextResponse.json({
      orderNumber,
      paymentMethod: "MANUAL_TRANSFER",
      bank: site.bank,
      total: pricing.total,
    });
  }

  try {
    const paystackRes = await initializeTransaction({
      email: data.customerEmail,
      amountNaira: pricing.total,
      reference: `${orderNumber}-${randomUUID().slice(0, 6)}`,
      callbackUrl: `${site.url}/checkout/success`,
      metadata: { orderId: order.id, orderNumber },
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { paystackReference: paystackRes.data.reference },
    });

    return NextResponse.json({
      orderNumber,
      paymentMethod: "PAYSTACK",
      authorizationUrl: paystackRes.data.authorization_url,
    });
  } catch (err) {
    await prisma.order.update({ where: { id: order.id }, data: { status: "FAILED" } });
    const message = err instanceof Error ? err.message : "Payment initialization failed";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
