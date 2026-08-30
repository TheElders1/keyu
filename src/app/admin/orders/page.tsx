import Link from "next/link";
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

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 100 });

  return (
    <div>
      <h1 className="text-2xl font-bold">Orders</h1>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 text-neutral-500">
              <th className="py-2">Order</th>
              <th className="py-2">Customer</th>
              <th className="py-2">Amount</th>
              <th className="py-2">Payment</th>
              <th className="py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-b border-neutral-100">
                <td className="py-3">
                  <Link href={`/admin/orders/${o.id}`} className="font-medium text-accent hover:underline">
                    {o.orderNumber}
                  </Link>
                  <p className="text-xs text-neutral-500">{o.createdAt.toLocaleDateString()}</p>
                </td>
                <td className="py-3">{o.customerName}</td>
                <td className="py-3">{formatNaira(o.total)}</td>
                <td className="py-3">{o.paymentMethod === "PAYSTACK" ? "Paystack" : "Bank Transfer"}</td>
                <td className="py-3">
                  <span className={`rounded-full px-2 py-1 text-xs ${STATUS_STYLES[o.status]}`}>{o.status}</span>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr><td colSpan={5} className="py-6 text-center text-neutral-500">No orders yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
