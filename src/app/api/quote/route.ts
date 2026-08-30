import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { computeOrderPricing } from "@/lib/order-pricing";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  const { state, subtotal, discountCode } = await req.json();

  if (!state || typeof subtotal !== "number") {
    return NextResponse.json({ error: "state and subtotal are required" }, { status: 400 });
  }

  let hasUsedFreeShipping: boolean | null = null;
  if (session?.user?.id) {
    const user = await prisma.user.findUnique({ where: { id: session.user.id } });
    hasUsedFreeShipping = user?.hasUsedFreeShipping ?? null;
  }

  const pricing = await computeOrderPricing({
    state,
    subtotal,
    discountCode,
    isLoggedIn: Boolean(session?.user?.id),
    userHasUsedFreeShipping: hasUsedFreeShipping,
  });

  return NextResponse.json(pricing);
}
