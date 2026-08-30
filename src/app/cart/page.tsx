"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useCartStore } from "@/store/cart";
import { formatNaira } from "@/lib/money";

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <p className="mt-2 text-neutral-600">Looks like you haven&apos;t added anything yet.</p>
        <Link href="/shop" className="btn-primary mt-6 inline-flex">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container-page py-8">
      <h1 className="text-2xl font-bold">Your Cart</h1>
      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
        <ul className="divide-y divide-neutral-200">
          {items.map((item) => (
            <li key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4 py-5">
              <div className="relative h-24 w-20 flex-shrink-0 overflow-hidden rounded-md bg-neutral-100">
                {item.image && <Image src={item.image} alt={item.name} fill className="object-cover" />}
              </div>
              <div className="flex-1">
                <Link href={`/product/${item.slug}`} className="font-medium hover:text-accent">{item.name}</Link>
                <p className="text-sm text-neutral-500">Size: {item.size} · Colour: {item.color}</p>
                <p className="mt-1 text-sm font-semibold">{formatNaira(item.unitPrice)}</p>
                <div className="mt-2 flex items-center gap-3">
                  <div className="flex items-center rounded border border-neutral-300">
                    <button
                      className="px-2 py-1"
                      onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity - 1)}
                    >-</button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <button
                      className="px-2 py-1"
                      onClick={() => updateQuantity(item.productId, item.size, item.color, item.quantity + 1)}
                    >+</button>
                  </div>
                  <button
                    className="text-sm text-accent hover:underline"
                    onClick={() => removeItem(item.productId, item.size, item.color)}
                  >
                    Remove
                  </button>
                </div>
              </div>
              <div className="text-sm font-semibold">{formatNaira(item.unitPrice * item.quantity)}</div>
            </li>
          ))}
        </ul>

        <div className="card h-fit p-6">
          <h2 className="text-lg font-semibold">Order Summary</h2>
          <div className="mt-4 flex justify-between text-sm">
            <span>Subtotal</span>
            <span className="font-medium">{formatNaira(subtotal)}</span>
          </div>
          <p className="mt-1 text-xs text-neutral-500">Shipping and any discounts are calculated at checkout.</p>
          <Link href="/checkout" className="btn-primary mt-5 block text-center">Proceed to Checkout</Link>
          <Link href="/shop" className="mt-3 block text-center text-sm text-neutral-600 hover:text-accent">Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
}
