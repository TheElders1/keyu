export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <div className="container-page max-w-3xl py-12">
      <h1 className="text-3xl font-bold">About Tumbler Stores</h1>
      <div className="prose-neutral mt-6 space-y-4 text-neutral-700">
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
  );
}
