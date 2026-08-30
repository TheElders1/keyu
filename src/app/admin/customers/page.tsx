import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/money";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  const customers = await prisma.user.findMany({
    where: { role: "CUSTOMER" },
    orderBy: { createdAt: "desc" },
    include: {
      orders: { where: { status: { in: ["PAID", "PROCESSING", "SHIPPED", "DELIVERED"] } } },
    },
  });

  return (
    <div>
      <h1 className="text-2xl font-bold">Customers</h1>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 text-neutral-500">
              <th className="py-2">Name</th>
              <th className="py-2">Email</th>
              <th className="py-2">Phone</th>
              <th className="py-2">Orders</th>
              <th className="py-2">Total Spent</th>
              <th className="py-2">Free Shipping Used</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id} className="border-b border-neutral-100">
                <td className="py-3">{c.firstName} {c.lastName}</td>
                <td className="py-3">{c.email}</td>
                <td className="py-3">{c.phone}</td>
                <td className="py-3">{c.orders.length}</td>
                <td className="py-3">{formatNaira(c.orders.reduce((sum, o) => sum + o.total, 0))}</td>
                <td className="py-3">{c.hasUsedFreeShipping ? "Yes" : "No"}</td>
              </tr>
            ))}
            {customers.length === 0 && (
              <tr><td colSpan={6} className="py-6 text-center text-neutral-500">No customers yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
