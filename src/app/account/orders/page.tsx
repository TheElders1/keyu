import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/money";

export const dynamic = "force-dynamic";

const STATUS_STYLES: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  PAID: "bg-blue-100 text-blue-800",
  PROCESSING: "bg-blue-100 text-blue-800",
  SHIPPED: "bg-purple-100 text-purple-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-neutral-200 text-neutral-700",
  REFUNDED: "bg-neutral-200 text-neutral-700",
  FAILED: "bg-red-100 text-red-800",
};

export default async function OrdersPage() {
  const session = await getServerSession(authOptions);
  const orders = await prisma.order.findMany({
    where: { userId: session!.user.id },
    orderBy: { createdAt: "desc" },
    include: { items: true },
  });

  return (
    <div className="container-page py-8">
      <h1 className="text-2xl font-bold">My Orders</h1>

      {orders.length === 0 ? (
        <div className="mt-8 text-center">
          <p className="text-neutral-600">You haven&apos;t placed any orders yet.</p>
          <Link href="/shop" className="btn-primary mt-4 inline-flex">Start Shopping</Link>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="card p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-semibold">Order #{order.orderNumber}</p>
                  <p className="text-xs text-neutral-500">{order.createdAt.toLocaleDateString("en-NG", { year: "numeric", month: "short", day: "numeric" })}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${STATUS_STYLES[order.status]}`}>
                  {order.status}
                </span>
              </div>
              <ul className="mt-3 space-y-1 text-sm text-neutral-600">
                {order.items.map((item) => (
                  <li key={item.id}>{item.quantity}x {item.name} ({item.size}/{item.color})</li>
                ))}
              </ul>
              <p className="mt-3 font-semibold">{formatNaira(order.total)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
