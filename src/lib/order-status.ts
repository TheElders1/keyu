import { prisma } from "@/lib/prisma";

export async function markOrderPaidByReference(reference: string) {
  const order = await prisma.order.findUnique({ where: { paystackReference: reference } });
  if (!order) return null;
  if (order.status === "PAID" || order.status === "PROCESSING" || order.status === "SHIPPED" || order.status === "DELIVERED") {
    return order;
  }

  const updated = await prisma.order.update({
    where: { id: order.id },
    data: { status: "PAID" },
  });

  if (order.userId && order.freeShippingApplied) {
    await prisma.user.update({
      where: { id: order.userId },
      data: { hasUsedFreeShipping: true },
    });
  }

  return updated;
}
