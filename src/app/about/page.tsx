import BrandHero from "@/components/BrandHero";

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <div>
      <BrandHero className="h-56 sm:h-72">
        <h1 className="text-center text-3xl font-bold text-white sm:text-4xl">About Tumbler Stores</h1>
      </BrandHero>
      <div className="container-page max-w-3xl py-12">
        <div className="prose-neutral space-y-4 text-neutral-700">
          <p>
            Tumbler Stores is a Nigerian fashion and streetwear store bringing you curated,
            quality clothing at honest prices — delivered nationwide.
          </p>
          <p>
            We work directly with trusted suppliers to source each item you see on our shelves,
            so every order is checked for quality before it ships to you.
          </p>
          <p>
            Have a question about an order, a product, or just want to say hi? Reach us anytime
            on WhatsApp or through our <a href="/contact" className="text-accent underline">Contact page</a>.
          </p>
        </div>
      </div>
    </div>
  );
}
