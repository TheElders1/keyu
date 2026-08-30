import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [salesAgg, orderCount, pendingCount, customerCount, lowStock, recentOrders] = await Promise.all([
    prisma.order.aggregate({
      _sum: { total: true },
      where: { status: { in: ["PAID", "PROCESSING", "SHIPPED", "DELIVERED"] } },
    }),
    prisma.order.count(),
    prisma.order.count({ where: { status: "PENDING" } }),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.product.findMany({ where: { stock: { lte: 5 }, isActive: true }, take: 5, orderBy: { stock: "asc" } }),
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  const stats = [
    { label: "Total Sales", value: formatNaira(salesAgg._sum.total ?? 0) },
    { label: "Total Orders", value: orderCount },
    { label: "Pending Orders", value: pendingCount },
    { label: "Customers", value: customerCount },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">Overview</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card p-5">
            <p className="text-xs text-neutral-500">{s.label}</p>
            <p className="mt-1 text-xl font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="card p-5">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold">Recent Orders</h2>
            <Link href="/admin/orders" className="text-sm text-accent">View all &rarr;</Link>
          </div>
          <ul className="divide-y divide-neutral-200 text-sm">
            {recentOrders.map((o) => (
              <li key={o.id} className="flex justify-between py-2">
                <span>{o.orderNumber} — {o.customerName}</span>
                <span>{formatNaira(o.total)}</span>
              </li>
            ))}
            {recentOrders.length === 0 && <p className="text-neutral-500">No orders yet.</p>}
          </ul>
        </div>

        <div className="card p-5">
          <h2 className="mb-3 font-semibold">Low Stock Alerts</h2>
          <ul className="divide-y divide-neutral-200 text-sm">
            {lowStock.map((p) => (
              <li key={p.id} className="flex justify-between py-2">
                <span>{p.name}</span>
                <span className="font-semibold text-accent">{p.stock} left</span>
              </li>
            ))}
            {lowStock.length === 0 && <p className="text-neutral-500">All products are well stocked.</p>}
          </ul>
        </div>
      </div>
    </div>
  );
}
