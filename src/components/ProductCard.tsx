import Link from "next/link";
import Image from "next/image";
import { formatNaira } from "@/lib/money";

export interface ProductCardData {
  slug: string;
  name: string;
  price: number;
  discountPrice: number | null;
  images: string[];
  stock: number;
}

export default function ProductCard({ product }: { product: ProductCardData }) {
  const displayPrice = product.discountPrice ?? product.price;
  const hasDiscount = product.discountPrice != null && product.discountPrice < product.price;

  return (
    <Link href={`/product/${product.slug}`} className="group block">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-neutral-100">
        {product.images[0] && (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}
        {product.stock <= 0 && (
          <span className="absolute left-2 top-2 rounded bg-neutral-900/80 px-2 py-1 text-xs font-semibold text-white">
            Out of stock
          </span>
        )}
        {hasDiscount && product.stock > 0 && (
          <span className="absolute left-2 top-2 rounded bg-accent px-2 py-1 text-xs font-semibold text-white">
            Sale
          </span>
        )}
      </div>
      <div className="mt-3">
        <h3 className="text-sm font-medium text-neutral-900 group-hover:text-accent">
          {product.name}
        </h3>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-sm font-semibold">{formatNaira(displayPrice)}</span>
          {hasDiscount && (
            <span className="text-xs text-neutral-400 line-through">
              {formatNaira(product.price)}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
