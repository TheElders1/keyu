import BrandHero from "@/components/BrandHero";

export const metadata = { title: "FAQ" };

const FAQS = [
  {
    q: "How long does delivery take?",
    a: "Lagos orders typically arrive in 1-3 business days. Other states usually take 3-5 business days depending on location.",
  },
  {
    q: "How do I get free shipping?",
    a: "Create an account and your first completed order ships free, anywhere in Nigeria. This applies once per customer.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept card, bank transfer and USSD payments securely via Paystack, plus manual bank transfer if you prefer.",
  },
  {
    q: "Can I return or exchange an item?",
    a: "Yes — see our Return & Refund Policy for eligibility and how to start a return.",
  },
  {
    q: "How do I track my order?",
    a: "Log in and visit My Account > Orders to see your order status. We'll also notify you as your order moves from Processing to Shipped to Delivered.",
  },
  {
    q: "I need help with my order, who do I contact?",
    a: "Message us on WhatsApp or email us — details on our Contact page.",
  },
];

export default function FaqPage() {
  return (
    <div>
      <BrandHero className="h-56 sm:h-72">
        <h1 className="text-center text-3xl font-bold text-white sm:text-4xl">Frequently Asked Questions</h1>
      </BrandHero>
      <div className="container-page max-w-2xl py-12">
        <div className="divide-y divide-neutral-200">
          {FAQS.map((item) => (
            <div key={item.q} className="py-4">
              <p className="font-semibold">{item.q}</p>
              <p className="mt-1 text-sm text-neutral-600">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
