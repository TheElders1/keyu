import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

const NAV = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/discounts", label: "Discount Codes" },
  { href: "/admin/shipping", label: "Shipping & Settings" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session || session.user.role !== "ADMIN") {
    redirect("/");
  }

  return (
    <div className="container-page grid grid-cols-1 gap-8 py-8 lg:grid-cols-[220px_1fr]">
      <aside>
        <h2 className="mb-4 text-lg font-bold">Admin Dashboard</h2>
        <nav className="space-y-1 text-sm">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="block rounded px-3 py-2 hover:bg-neutral-100">
              {item.label}
            </Link>
          ))}
          <Link href="/" className="mt-4 block rounded px-3 py-2 text-neutral-500 hover:bg-neutral-100">
            &larr; Back to store
          </Link>
        </nav>
      </aside>
      <div>{children}</div>
    </div>
  );
}
