import BrandHero from "@/components/BrandHero";

export const metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <div>
      <BrandHero className="h-56 sm:h-72">
        <h1 className="text-center text-3xl font-bold text-white sm:text-4xl">Terms &amp; Conditions</h1>
      </BrandHero>
      <div className="container-page max-w-2xl py-12">
        <div className="space-y-4 text-sm text-neutral-700">
          <p>By using Tumbler Stores, you agree to the following terms.</p>
          <h2 className="text-lg font-semibold text-neutral-900">Orders &amp; Payment</h2>
          <p>
            All prices are listed in Nigerian Naira (₦). Orders are confirmed once payment is
            received via our payment gateway or verified bank transfer.
          </p>
          <h2 className="text-lg font-semibold text-neutral-900">Free Shipping Promotion</h2>
          <p>
            First-order free shipping applies once per customer/account and requires a verified
            email address. We reserve the right to modify or end this promotion at any time.
          </p>
          <h2 className="text-lg font-semibold text-neutral-900">Product Availability</h2>
          <p>
            We make every effort to keep stock levels accurate. If an item becomes unavailable
            after you order, we will contact you to offer an alternative or a full refund.
          </p>
          <h2 className="text-lg font-semibold text-neutral-900">Account Responsibility</h2>
          <p>You are responsible for keeping your account login details secure and for the accuracy of information you provide at checkout.</p>
          <h2 className="text-lg font-semibold text-neutral-900">Changes to These Terms</h2>
          <p>We may update these terms from time to time. Continued use of the site means you accept the current terms.</p>
        </div>
      </div>
    </div>
  );
}
