"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useCartStore } from "@/store/cart";
import { formatNaira } from "@/lib/money";
import { NIGERIAN_STATES, site } from "@/lib/site";

interface Quote {
  shippingFee: number;
  freeShippingApplied: boolean;
  discountAmount: number;
  discountCodeValid: boolean;
  discountError?: string;
  total: number;
}

export default function CheckoutPage() {
  const { items, clear } = useCartStore();
  const { data: session } = useSession();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  const [form, setForm] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    customerWhatsapp: "",
    state: "Lagos",
    city: "",
    fullAddress: "",
    landmark: "",
    deliveryInstructions: "",
    discountCode: "",
    paymentMethod: "PAYSTACK" as "PAYSTACK" | "MANUAL_TRANSFER",
  });

  const [quote, setQuote] = useState<Quote | null>(null);
  const [quoting, setQuoting] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (session?.user?.name) {
      setForm((f) => ({ ...f, customerName: session.user.name || f.customerName, customerEmail: session.user.email || f.customerEmail }));
    }
  }, [session]);

  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  useEffect(() => {
    if (!mounted || items.length === 0) return;
    setQuoting(true);
    const timeout = setTimeout(() => {
      fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ state: form.state, subtotal, discountCode: form.discountCode || undefined }),
      })
        .then((r) => r.json())
        .then(setQuote)
        .finally(() => setQuoting(false));
    }, 350);
    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.state, form.discountCode, subtotal, mounted]);

  function updateField<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({
            productId: i.productId,
            size: i.size,
            color: i.color,
            quantity: i.quantity,
          })),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(typeof json.error === "string" ? json.error : "Something went wrong. Please try again.");
        return;
      }
      clear();
      if (json.paymentMethod === "PAYSTACK") {
        window.location.href = json.authorizationUrl;
      } else {
        router.push(`/checkout/success?order=${json.orderNumber}&manual=1`);
      }
    } catch {
      setError("Could not reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (!mounted) return null;

  if (items.length === 0) {
    return (
      <div className="container-page py-16 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Link href="/shop" className="btn-primary mt-6 inline-flex">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="container-page py-8">
      <h1 className="text-2xl font-bold">Checkout</h1>
      <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px]">
        <div className="space-y-8">
          <section className="card p-6">
            <h2 className="mb-4 text-lg font-semibold">Customer Information</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="customerName" className="label">Full Name</label>
                <input id="customerName" required className="input" value={form.customerName} onChange={(e) => updateField("customerName", e.target.value)} />
              </div>
              <div>
                <label htmlFor="customerEmail" className="label">Email</label>
                <input id="customerEmail" required type="email" className="input" value={form.customerEmail} onChange={(e) => updateField("customerEmail", e.target.value)} />
              </div>
              <div>
                <label htmlFor="customerPhone" className="label">Phone Number</label>
                <input id="customerPhone" required className="input" value={form.customerPhone} onChange={(e) => updateField("customerPhone", e.target.value)} />
              </div>
              <div>
                <label htmlFor="customerWhatsapp" className="label">WhatsApp Number (optional)</label>
                <input id="customerWhatsapp" className="input" value={form.customerWhatsapp} onChange={(e) => updateField("customerWhatsapp", e.target.value)} />
              </div>
            </div>
          </section>

          <section className="card p-6">
            <h2 className="mb-4 text-lg font-semibold">Delivery Information</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="state" className="label">State</label>
                <select id="state" className="input" value={form.state} onChange={(e) => updateField("state", e.target.value)}>
                  {NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label htmlFor="city" className="label">City / LGA</label>
                <input id="city" required className="input" value={form.city} onChange={(e) => updateField("city", e.target.value)} />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="fullAddress" className="label">Full Delivery Address</label>
                <input id="fullAddress" required className="input" value={form.fullAddress} onChange={(e) => updateField("fullAddress", e.target.value)} />
              </div>
              <div>
                <label htmlFor="landmark" className="label">Landmark (optional)</label>
                <input id="landmark" className="input" value={form.landmark} onChange={(e) => updateField("landmark", e.target.value)} />
              </div>
              <div>
                <label htmlFor="deliveryInstructions" className="label">Delivery Instructions (optional)</label>
                <input id="deliveryInstructions" className="input" value={form.deliveryInstructions} onChange={(e) => updateField("deliveryInstructions", e.target.value)} />
              </div>
            </div>
          </section>

          <section className="card p-6">
            <h2 className="mb-4 text-lg font-semibold">Payment Method</h2>
            <div className="space-y-3">
              <label className="flex items-center gap-3 rounded border border-neutral-300 p-3">
                <input type="radio" name="paymentMethod" checked={form.paymentMethod === "PAYSTACK"} onChange={() => updateField("paymentMethod", "PAYSTACK")} />
                <span>Pay Online — Card, Bank Transfer, USSD (via Paystack)</span>
              </label>
              <label className="flex items-center gap-3 rounded border border-neutral-300 p-3">
                <input type="radio" name="paymentMethod" checked={form.paymentMethod === "MANUAL_TRANSFER"} onChange={() => updateField("paymentMethod", "MANUAL_TRANSFER")} />
                <span>Manual Bank Transfer</span>
              </label>
            </div>
            <p className="mt-3 text-xs text-neutral-500">
              We never ask for your card PIN, OTP, or banking password on this site.
            </p>
          </section>
        </div>

        <div className="card h-fit space-y-4 p-6">
          <h2 className="text-lg font-semibold">Order Summary</h2>
          <ul className="space-y-2 text-sm">
            {items.map((i) => (
              <li key={`${i.productId}-${i.size}-${i.color}`} className="flex justify-between">
                <span>{i.name} ({i.size}/{i.color}) x{i.quantity}</span>
                <span>{formatNaira(i.unitPrice * i.quantity)}</span>
              </li>
            ))}
          </ul>

          <div>
            <label htmlFor="discountCode" className="label">Discount Code</label>
            <input
              id="discountCode"
              className="input"
              placeholder="Enter code"
              value={form.discountCode}
              onChange={(e) => updateField("discountCode", e.target.value)}
            />
            {quote?.discountError && <p className="mt-1 text-xs text-red-600">{quote.discountError}</p>}
          </div>

          <div className="space-y-1 border-t border-neutral-200 pt-3 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><span>{formatNaira(subtotal)}</span></div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>
                {quoting ? "..." : quote?.freeShippingApplied ? <span className="text-green-700">FREE</span> : formatNaira(quote?.shippingFee ?? 0)}
              </span>
            </div>
            {quote && quote.discountAmount > 0 && (
              <div className="flex justify-between text-green-700">
                <span>Discount</span>
                <span>-{formatNaira(quote.discountAmount)}</span>
              </div>
            )}
            {quote?.freeShippingApplied && (
              <p className="text-xs text-green-700">🎁 First-order free shipping applied!</p>
            )}
            <div className="flex justify-between border-t border-neutral-200 pt-2 text-base font-bold">
              <span>Total</span>
              <span>{quoting || !quote ? formatNaira(subtotal) : formatNaira(quote.total)}</span>
            </div>
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}

          <button type="submit" disabled={submitting} className="btn-primary w-full">
            {submitting ? "Processing..." : "Place Order"}
          </button>
          <p className="text-center text-xs text-neutral-500">
            Questions? <a className="underline" href={`https://wa.me/${site.whatsappNumber}`} target="_blank" rel="noopener noreferrer">Chat with us on WhatsApp</a>
          </p>
        </div>
      </form>
    </div>
  );
}
