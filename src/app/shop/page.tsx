import { Prisma, Category, Gender } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import BrandWatermark from "@/components/BrandWatermark";
import { CATEGORY_LIST, CATEGORY_LABELS, GENDER_LIST, GENDER_LABELS } from "@/lib/categories";
import Link from "next/link";

export const dynamic = "force-dynamic";

export const metadata = { title: "Shop All" };

interface ShopPageProps {
  searchParams: {
    gender?: string;
    category?: string;
    q?: string;
    size?: string;
    color?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
  };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const { gender, category, q, size, color, minPrice, maxPrice, sort } = searchParams;

  const where: Prisma.ProductWhereInput = { isActive: true };

  if (gender && gender in GENDER_LABELS) {
    where.gender = gender as Gender;
  }
  if (category && category in CATEGORY_LABELS) {
    where.category = category as Category;
  }
  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { description: { contains: q, mode: "insensitive" } },
    ];
  }
  if (size) where.sizes = { has: size };
  if (color) where.colors = { has: color };
  if (minPrice || maxPrice) {
    where.price = {
      ...(minPrice ? { gte: Number(minPrice) } : {}),
      ...(maxPrice ? { lte: Number(maxPrice) } : {}),
    };
  }

  const orderBy: Prisma.ProductOrderByWithRelationInput =
    sort === "price_asc" ? { price: "asc" } :
    sort === "price_desc" ? { price: "desc" } :
    { createdAt: "desc" };

  const products = await prisma.product.findMany({ where, orderBy });

  const allSizes = Array.from(new Set(products.flatMap((p) => p.sizes))).sort();
  const allColors = Array.from(new Set(products.flatMap((p) => p.colors))).sort();

  function buildHref(overrides: Record<string, string | undefined>) {
    const params = new URLSearchParams();
    const merged = { gender, category, q, size, color, minPrice, maxPrice, sort, ...overrides };
    Object.entries(merged).forEach(([k, v]) => {
      if (v) params.set(k, v);
    });
    const qs = params.toString();
    return qs ? `/shop?${qs}` : "/shop";
  }

  return (
    <div className="container-page py-8">
      <BrandWatermark />
      <h1 className="text-2xl font-bold">Shop All</h1>

      <form className="mt-4 flex flex-wrap items-center gap-3" action="/shop" method="get">
        <input
          type="search"
          name="q"
          defaultValue={q}
          placeholder="Search products..."
          className="input max-w-xs"
        />
        {gender && <input type="hidden" name="gender" value={gender} />}
        {category && <input type="hidden" name="category" value={category} />}
        <button type="submit" className="btn-secondary">Search</button>
      </form>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="space-y-6">
          <div>
            <h3 className="mb-2 font-semibold">Shop By</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href={buildHref({ gender: undefined })} className={!gender ? "font-semibold text-accent" : "text-neutral-600 hover:text-accent"}>
                  Everyone
                </Link>
              </li>
              {GENDER_LIST.map(([value, label]) => (
                <li key={value}>
                  <Link
                    href={buildHref({ gender: value })}
                    className={gender === value ? "font-semibold text-accent" : "text-neutral-600 hover:text-accent"}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-2 font-semibold">Category</h3>
            <ul className="space-y-1 text-sm">
              <li>
                <Link href={buildHref({ category: undefined })} className={!category ? "font-semibold text-accent" : "text-neutral-600 hover:text-accent"}>
                  All
                </Link>
              </li>
              {CATEGORY_LIST.map(([value, label]) => (
                <li key={value}>
                  <Link
                    href={buildHref({ category: value })}
                    className={category === value ? "font-semibold text-accent" : "text-neutral-600 hover:text-accent"}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {allSizes.length > 0 && (
            <div>
              <h3 className="mb-2 font-semibold">Size</h3>
              <div className="flex flex-wrap gap-2">
                {allSizes.map((s) => (
                  <Link
                    key={s}
                    href={buildHref({ size: size === s ? undefined : s })}
                    className={`rounded border px-2 py-1 text-xs ${size === s ? "border-accent text-accent" : "border-neutral-300 text-neutral-600"}`}
                  >
                    {s}
                  </Link>
                ))}
              </div>
            </div>
          )}

          {allColors.length > 0 && (
            <div>
              <h3 className="mb-2 font-semibold">Colour</h3>
              <div className="flex flex-wrap gap-2">
                {allColors.map((c) => (
                  <Link
                    key={c}
                    href={buildHref({ color: color === c ? undefined : c })}
                    className={`rounded border px-2 py-1 text-xs ${color === c ? "border-accent text-accent" : "border-neutral-300 text-neutral-600"}`}
                  >
                    {c}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <h3 className="mb-2 font-semibold">Sort</h3>
            <div className="flex flex-col gap-1 text-sm">
              <Link href={buildHref({ sort: undefined })} className={!sort ? "font-semibold text-accent" : "text-neutral-600"}>Newest</Link>
              <Link href={buildHref({ sort: "price_asc" })} className={sort === "price_asc" ? "font-semibold text-accent" : "text-neutral-600"}>Price: Low to High</Link>
              <Link href={buildHref({ sort: "price_desc" })} className={sort === "price_desc" ? "font-semibold text-accent" : "text-neutral-600"}>Price: High to Low</Link>
            </div>
          </div>
        </aside>

        <div>
          <p className="mb-4 text-sm text-neutral-500">{products.length} products</p>
          {products.length === 0 ? (
            <p className="text-neutral-500">No products match your filters.</p>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
              {products.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
