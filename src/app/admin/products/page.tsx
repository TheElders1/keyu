import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/money";
import DeleteProductButton from "@/components/admin/DeleteProductButton";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Products</h1>
        <Link href="/admin/products/new" className="btn-primary">Add Product</Link>
      </div>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 text-neutral-500">
              <th className="py-2">Product</th>
              <th className="py-2">Price</th>
              <th className="py-2">Stock</th>
              <th className="py-2">Status</th>
              <th className="py-2"></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-neutral-100">
                <td className="py-3">{p.name}</td>
                <td className="py-3">{formatNaira(p.discountPrice ?? p.price)}</td>
                <td className="py-3">{p.stock}</td>
                <td className="py-3">
                  <span className={`rounded-full px-2 py-1 text-xs ${p.isActive ? "bg-green-100 text-green-800" : "bg-neutral-200 text-neutral-600"}`}>
                    {p.isActive ? "Active" : "Hidden"}
                  </span>
                </td>
                <td className="py-3 text-right">
                  <Link href={`/admin/products/${p.id}/edit`} className="mr-3 text-accent hover:underline">Edit</Link>
                  <DeleteProductButton productId={p.id} />
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr><td colSpan={5} className="py-6 text-center text-neutral-500">No products yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
