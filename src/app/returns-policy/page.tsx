export const metadata = { title: "Return & Refund Policy" };

export default function ReturnsPolicyPage() {
  return (
    <div className="container-page max-w-2xl py-12">
      <h1 className="text-3xl font-bold">Return &amp; Refund Policy</h1>
      <div className="mt-6 space-y-4 text-sm text-neutral-700">
        <h2 className="text-lg font-semibold text-neutral-900">Eligibility</h2>
        <p>
          Returns are accepted within 7 days of delivery, provided the item is unworn, unwashed,
          and in its original packaging with tags attached.
        </p>
        <h2 className="text-lg font-semibold text-neutral-900">Non-Returnable Items</h2>
        <p>Underwear and accessories cannot be returned for hygiene reasons, unless faulty.</p>
        <h2 className="text-lg font-semibold text-neutral-900">How to Start a Return</h2>
        <p>
          Message us on WhatsApp or email with your order number and reason for return. We&apos;ll
          guide you through the next steps.
        </p>
        <h2 className="text-lg font-semibold text-neutral-900">Refunds</h2>
        <p>
          Approved refunds are processed back to your original payment method within 5-7 business
          days of us receiving the returned item. Refunds for manual bank transfer orders are sent
          to the account the transfer was made from.
        </p>
        <h2 className="text-lg font-semibold text-neutral-900">Exchanges</h2>
        <p>Need a different size or colour? Let us know when you request your return and we&apos;ll arrange an exchange, subject to availability.</p>
      </div>
    </div>
  );
}
