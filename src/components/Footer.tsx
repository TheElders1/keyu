import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-neutral-200 bg-neutral-50">
      <div className="container-page grid grid-cols-2 gap-8 py-12 text-sm sm:grid-cols-4">
        <div className="col-span-2 sm:col-span-1">
          <div className="mb-3 text-lg font-extrabold">
            {site.name}<span className="text-accent">.ng</span>
          </div>
          <p className="text-neutral-600">
            Streetwear and everyday fashion, delivered across Nigeria.
          </p>
          <div className="mt-4 flex gap-3">
            <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-accent" aria-label="Instagram">
              Instagram
            </a>
            <a href={site.tiktokUrl} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-accent" aria-label="TikTok">
              TikTok
            </a>
            <a href={site.twitterUrl} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-accent" aria-label="X (Twitter)">
              X
            </a>
          </div>
        </div>

        <div>
          <div className="mb-3 font-semibold">Shop</div>
          <ul className="space-y-2 text-neutral-600">
            <li><Link href="/shop" className="hover:text-accent">All Products</Link></li>
            <li><Link href="/shop?category=TSHIRTS" className="hover:text-accent">T-Shirts</Link></li>
            <li><Link href="/shop?category=HOODIES" className="hover:text-accent">Hoodies</Link></li>
            <li><Link href="/account/wishlist" className="hover:text-accent">Wishlist</Link></li>
          </ul>
        </div>

        <div>
          <div className="mb-3 font-semibold">Help</div>
          <ul className="space-y-2 text-neutral-600">
            <li><Link href="/contact" className="hover:text-accent">Contact Us</Link></li>
            <li><Link href="/faq" className="hover:text-accent">FAQ</Link></li>
            <li><Link href="/shipping-policy" className="hover:text-accent">Shipping Policy</Link></li>
            <li><Link href="/returns-policy" className="hover:text-accent">Return &amp; Refund Policy</Link></li>
          </ul>
        </div>

        <div>
          <div className="mb-3 font-semibold">Company</div>
          <ul className="space-y-2 text-neutral-600">
            <li><Link href="/about" className="hover:text-accent">About Us</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-accent">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-accent">Terms &amp; Conditions</Link></li>
            <li><a href={`mailto:${site.email}`} className="hover:text-accent">{site.email}</a></li>
            <li><a href={`tel:${site.phone}`} className="hover:text-accent">{site.phone}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-neutral-200 py-4 text-center text-xs text-neutral-500">
        &copy; {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
