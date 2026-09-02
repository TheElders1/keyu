import { site } from "@/lib/site";
import BrandHero from "@/components/BrandHero";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <div>
      <BrandHero className="h-56 sm:h-72">
        <h1 className="text-center text-3xl font-bold text-white sm:text-4xl">Privacy Policy</h1>
      </BrandHero>
      <div className="container-page max-w-2xl py-12">
        <div className="space-y-4 text-sm text-neutral-700">
          <p>Last updated: {new Date().toLocaleDateString("en-NG", { year: "numeric", month: "long", day: "numeric" })}</p>
          <h2 className="text-lg font-semibold text-neutral-900">Information We Collect</h2>
          <p>
            When you create an account or place an order, we collect your name, email, phone
            number, delivery address, and order details. We do not collect or store your card
            details, bank PIN, or OTP — these are handled securely by our payment processor,
            Paystack.
          </p>
          <h2 className="text-lg font-semibold text-neutral-900">How We Use Your Information</h2>
          <p>
            We use your information to process orders, communicate delivery updates, provide
            customer support, and improve our store. We do not sell your personal information to
            third parties.
          </p>
          <h2 className="text-lg font-semibold text-neutral-900">Cookies &amp; Analytics</h2>
          <p>
            We may use cookies and analytics tools (such as Google Analytics and Meta Pixel) to
            understand how our store is used and to improve your shopping experience.
          </p>
          <h2 className="text-lg font-semibold text-neutral-900">Contact</h2>
          <p>Questions about this policy? Email us at {site.email}.</p>
        </div>
      </div>
    </div>
  );
}
