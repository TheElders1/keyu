"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useCartStore } from "@/store/cart";
import { whatsappLink } from "@/lib/site";

interface Props {
  productId: string;
  slug: string;
  name: string;
  image: string;
  unitPrice: number;
  sizes: string[];
  colors: string[];
  stock: number;
}

export default function ProductActions({
  productId,
  slug,
  name,
  image,
  unitPrice,
  sizes,
  colors,
  stock,
}: Props) {
  const [size, setSize] = useState(sizes[0] ?? "");
  const [color, setColor] = useState(colors[0] ?? "");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const [wishlisting, setWishlisting] = useState(false);
  const [wishlistMsg, setWishlistMsg] = useState<string | null>(null);

  const addItem = useCartStore((s) => s.addItem);
  const router = useRouter();
  const { data: session } = useSession();

  const outOfStock = stock <= 0;

  function handleAddToCart() {
    addItem({ productId, slug, name, image, unitPrice, size, color, quantity, maxStock: stock });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  function handleBuyNow() {
    addItem({ productId, slug, name, image, unitPrice, size, color, quantity, maxStock: stock });
    router.push("/checkout");
  }

  async function handleWishlist() {
    if (!session) {
      router.push(`/login?callbackUrl=/product/${slug}`);
      return;
    }
    setWishlisting(true);
    setWishlistMsg(null);
    try {
      const res = await fetch("/api/wishlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId }),
      });
      if (res.ok) {
        setWishlistMsg("Added to wishlist");
      } else {
        setWishlistMsg("Could not add to wishlist");
      }
    } finally {
      setWishlisting(false);
    }
  }

  return (
    <div className="space-y-5">
      {sizes.length > 0 && (
        <div>
          <div className="label">Size</div>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSize(s)}
                className={`rounded border px-3 py-1.5 text-sm ${
                  size === s ? "border-brand bg-brand text-white" : "border-neutral-300"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {colors.length > 0 && (
        <div>
          <div className="label">Colour</div>
          <div className="flex flex-wrap gap-2">
            {colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`rounded border px-3 py-1.5 text-sm ${
                  color === c ? "border-brand bg-brand text-white" : "border-neutral-300"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <div className="label">Quantity</div>
        <div className="flex w-fit items-center rounded border border-neutral-300">
          <button type="button" className="px-3 py-1.5" onClick={() => setQuantity((q) => Math.max(1, q - 1))}>-</button>
          <span className="w-10 text-center text-sm">{quantity}</span>
          <button type="button" className="px-3 py-1.5" onClick={() => setQuantity((q) => Math.min(stock, q + 1))}>+</button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={handleAddToCart} disabled={outOfStock} className="btn-secondary flex-1">
          {outOfStock ? "Out of Stock" : added ? "Added ✓" : "Add to Cart"}
        </button>
        <button type="button" onClick={handleBuyNow} disabled={outOfStock} className="btn-primary flex-1">
          Buy Now
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="button" onClick={handleWishlist} disabled={wishlisting} className="btn-outline flex-1">
          ♡ Save to Wishlist
        </button>
        <a
          href={whatsappLink(`Hello Tumbler Stores, I'm interested in ordering ${name} (${size}${color ? `, ${color}` : ""}).`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn flex-1 border border-[#25D366] text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-white"
        >
          WhatsApp Enquiry
        </a>
      </div>
      {wishlistMsg && <p className="text-sm text-neutral-600">{wishlistMsg}</p>}
    </div>
  );
}
