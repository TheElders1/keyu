"use client";

import Link from "next/link";
import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import CartBadge from "@/components/CartBadge";
import { site } from "@/lib/site";
import { CATEGORY_LIST, GENDER_LIST } from "@/lib/categories";

export default function Header() {
  const { data: session } = useSession();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <button
          className="md:hidden"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        </button>

        <Link href="/" className="text-xl font-extrabold tracking-tight">
          {site.name}<span className="text-accent">.ng</span>
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-6 text-sm font-medium md:flex">
          <Link href="/shop" className="hover:text-accent">Shop All</Link>
          {GENDER_LIST.map(([value, label]) => (
            <Link key={value} href={`/shop?gender=${value}`} className="hover:text-accent">
              {label}
            </Link>
          ))}
          {CATEGORY_LIST.slice(0, 2).map(([value, label]) => (
            <Link key={value} href={`/shop?category=${value}`} className="hover:text-accent">
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/shop" aria-label="Search" className="hidden sm:block">
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3-3" strokeLinecap="round" />
            </svg>
          </Link>
          {session ? (
            <div className="group relative">
              <Link href="/account" aria-label="My account">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" strokeLinecap="round" />
                </svg>
              </Link>
              <div className="invisible absolute right-0 top-full w-44 rounded-md border border-neutral-200 bg-white py-2 opacity-0 shadow-lg transition-opacity group-hover:visible group-hover:opacity-100">
                <Link href="/account" className="block px-4 py-2 text-sm hover:bg-neutral-50">My Account</Link>
                <Link href="/account/orders" className="block px-4 py-2 text-sm hover:bg-neutral-50">Orders</Link>
                <Link href="/account/wishlist" className="block px-4 py-2 text-sm hover:bg-neutral-50">Wishlist</Link>
                {session.user.role === "ADMIN" && (
                  <Link href="/admin" className="block px-4 py-2 text-sm hover:bg-neutral-50">Admin Dashboard</Link>
                )}
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="block w-full px-4 py-2 text-left text-sm text-accent hover:bg-neutral-50"
                >
                  Sign out
                </button>
              </div>
            </div>
          ) : (
            <Link href="/login" aria-label="Sign in">
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.8}>
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6" strokeLinecap="round" />
              </svg>
            </Link>
          )}
          <CartBadge />
        </div>
      </div>

      {menuOpen && (
        <nav className="border-t border-neutral-200 bg-white px-4 py-3 md:hidden">
          <Link href="/shop" className="block py-2 text-sm font-medium" onClick={() => setMenuOpen(false)}>
            Shop All
          </Link>
          <p className="mt-2 text-xs font-semibold uppercase text-neutral-400">Shop By</p>
          {GENDER_LIST.map(([value, label]) => (
            <Link
              key={value}
              href={`/shop?gender=${value}`}
              className="block py-2 text-sm font-medium"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          <p className="mt-2 text-xs font-semibold uppercase text-neutral-400">Category</p>
          {CATEGORY_LIST.map(([value, label]) => (
            <Link
              key={value}
              href={`/shop?category=${value}`}
              className="block py-2 text-sm font-medium"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
