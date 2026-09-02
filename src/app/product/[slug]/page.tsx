import Image from "next/image";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatNaira } from "@/lib/money";
import { CATEGORY_LABELS, GENDER_LABELS } from "@/lib/categories";
import ProductActions from "@/components/ProductActions";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({ where: { slug: params.slug } });
  if (!product) return {};
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: product.images,
    },
  };
}

export default async function ProductPage({ params }: { params: { slug: string } }) {
  const product = await prisma.product.findUnique({ where: { slug: params.slug } });
  if (!product || !product.isActive) notFound();

  const related = await prisma.product.findMany({
    where: { category: product.category, isActive: true, NOT: { id: product.id } },
    take: 4,
  });

  const hasDiscount = product.discountPrice != null && product.discountPrice < product.price;

  return (
    <div className="container-page py-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-neutral-100">
            <Image src={product.images[0] || "/placeholder.png"} alt={product.name} fill className="object-cover" priority />
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 grid grid-cols-4 gap-3">
              {product.images.slice(1).map((img) => (
                <div key={img} className="relative aspect-square overflow-hidden rounded-md bg-neutral-100">
                  <Image src={img} alt={product.name} fill className="object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-medium text-accent">
            {GENDER_LABELS[product.gender]} · {CATEGORY_LABELS[product.category]}
          </p>
          <h1 className="mt-1 text-3xl font-bold">{product.name}</h1>

          <div className="mt-3 flex items-center gap-3">
            <span className="text-2xl font-bold">
              {formatNaira(hasDiscount ? product.discountPrice! : product.price)}
            </span>
            {hasDiscount && (
              <span className="text-lg text-neutral-400 line-through">{formatNaira(product.price)}</span>
            )}
          </div>

          <p className="mt-2 text-sm">
            {product.stock > 0 ? (
              <span className="text-green-700">In stock ({product.stock} available)</span>
            ) : (
              <span className="text-red-600">Out of stock</span>
            )}
          </p>

          <p className="mt-4 text-neutral-700">{product.description}</p>

          <dl className="mt-4 space-y-1 text-sm text-neutral-600">
            <div><dt className="inline font-medium">Material: </dt><dd className="inline">{product.material}</dd></div>
            {product.sizeGuide && (
              <div><dt className="inline font-medium">Size guide: </dt><dd className="inline">{product.sizeGuide}</dd></div>
            )}
            <div><dt className="inline font-medium">Delivery: </dt><dd className="inline">Nationwide delivery in 2-5 business days. See our <a href="/shipping-policy" className="underline">Shipping Policy</a>.</dd></div>
          </dl>

          <div className="mt-6">
            <ProductActions
              productId={product.id}
              slug={product.slug}
              name={product.name}
              image={product.images[0] || "/placeholder.png"}
              unitPrice={hasDiscount ? product.discountPrice! : product.price}
              sizes={product.sizes}
              colors={product.colors}
              stock={product.stock}
            />
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">You may also like</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </div>
  );
}
