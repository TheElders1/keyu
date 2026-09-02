import { site, whatsappLink } from "@/lib/site";
import BrandHero from "@/components/BrandHero";

export const metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <div>
      <BrandHero className="h-56 sm:h-72">
        <h1 className="text-center text-3xl font-bold text-white sm:text-4xl">Contact Us</h1>
      </BrandHero>
      <div className="container-page max-w-2xl py-12">
        <p className="text-neutral-600">We usually reply within a few hours during business hours.</p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <a href={whatsappLink("Hello Tumbler Stores, I have a question.")} target="_blank" rel="noopener noreferrer" className="card p-5 hover:border-accent">
            <p className="font-semibold">WhatsApp</p>
            <p className="text-sm text-neutral-600">Chat with us directly</p>
          </a>
          <a href={`tel:${site.phone}`} className="card p-5 hover:border-accent">
            <p className="font-semibold">Phone</p>
            <p className="text-sm text-neutral-600">{site.phone}</p>
          </a>
          <a href={`mailto:${site.email}`} className="card p-5 hover:border-accent">
            <p className="font-semibold">Email</p>
            <p className="text-sm text-neutral-600">{site.email}</p>
          </a>
          <a href={site.instagramUrl} target="_blank" rel="noopener noreferrer" className="card p-5 hover:border-accent">
            <p className="font-semibold">Instagram</p>
            <p className="text-sm text-neutral-600">Follow for new arrivals</p>
          </a>
        </div>

        <div className="mt-8 text-sm text-neutral-600">
          <p className="font-semibold text-neutral-900">Business Hours</p>
          <p>Monday – Saturday: 9am – 7pm (WAT)</p>
          <p>Sunday: Closed</p>
        </div>
      </div>
    </div>
  );
}
