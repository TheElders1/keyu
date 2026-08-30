import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import ProductCard from "@/components/ProductCard";
import Testimonials from "@/components/Testimonials";
import { CATEGORY_LIST } from "@/lib/categories";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [featured, newArrivals, bestSellers, testimonials] = await Promise.all([
    prisma.product.findMany({ where: { isActive: true, isFeatured: true }, take: 4 }),
    prisma.product.findMany({ where: { isActive: true, isNewArrival: true }, take: 4, orderBy: { createdAt: "desc" } }),
    prisma.product.findMany({ where: { isActive: true, isBestSeller: true }, take: 4 }),
    prisma.testimonial.findMany({ where: { isActive: true }, take: 6 }),
  ]);

  return (
    <div>
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-brand text-white">
        <Image
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=1600"
          alt="Tumbler Stores fashion"
          fill
          priority
          className="object-cover opacity-50"
        />
        <div className="relative z-10 mx-auto max-w-2xl px-4 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            Wear What Moves You
          </h1>
          <p className="mx-auto mt-4 max-w-lg text-neutral-200">
            Fresh streetwear and everyday fashion, curated for Nigeria. Free shipping on your first order.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <Link href="/shop" className="btn-primary bg-accent hover:bg-accent/90">
              Shop Now
            </Link>
            <Link href="/signup" className="btn-outline border-white text-white hover:bg-white/10">
              Get Free Shipping
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-10">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {CATEGORY_LIST.slice(0, 5).map(([value, label]) => (
            <Link
              key={value}
              href={`/shop?category=${value}`}
              className="card flex items-center justify-center py-6 text-sm font-semibold hover:border-accent hover:text-accent"
            >
              {label}
            </Link>
          ))}
        </div>
      </section>

      {featured.length > 0 && (
        <section className="container-page py-10">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold">Featured</h2>
            <Link href="/shop" className="text-sm font-medium text-accent">Shop all &rarr;</Link>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      <section className="bg-accent py-10 text-center text-white">
        <div className="container-page">
          <h2 className="text-2xl font-bold sm:text-3xl">FIRST ORDER? GET FREE SHIPPING 🎉</h2>
          <p className="mx-auto mt-2 max-w-xl text-white/90">
            Create an account and your first completed order ships free, anywhere in Nigeria.
          </p>
          <Link href="/signup" className="btn-primary mt-5 inline-flex bg-white text-accent hover:bg-neutral-100">
            Sign Up Free
          </Link>
        </div>
      </section>

      {newArrivals.length > 0 && (
        <section className="container-page py-10">
          <h2 className="mb-6 text-2xl font-bold">New Arrivals</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {bestSellers.length > 0 && (
        <section className="container-page py-10">
          <h2 className="mb-6 text-2xl font-bold">Best Sellers</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4">
            {bestSellers.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      <Testimonials testimonials={testimonials} />
    </div>
  );
}
