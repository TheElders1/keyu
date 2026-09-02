import BrandHero from "@/components/BrandHero";

export const metadata = { title: "Shipping Policy" };

export default function ShippingPolicyPage() {
  return (
    <div>
      <BrandHero className="h-56 sm:h-72">
        <h1 className="text-center text-3xl font-bold text-white sm:text-4xl">Shipping Policy</h1>
      </BrandHero>
      <div className="container-page max-w-2xl py-12">
        <div className="space-y-4 text-sm text-neutral-700">
          <p>
            We deliver to all 36 states and the FCT. Shipping fees are calculated automatically at
            checkout based on your delivery state.
          </p>
          <h2 className="text-lg font-semibold text-neutral-900">First-Order Free Shipping</h2>
          <p>
            Create an account and your first completed order ships free, anywhere in Nigeria. This
            offer applies once per customer/account.
          </p>
          <h2 className="text-lg font-semibold text-neutral-900">Delivery Times</h2>
          <p>Lagos: 1-3 business days. Other states: 3-5 business days. Remote areas may take slightly longer.</p>
          <h2 className="text-lg font-semibold text-neutral-900">Order Tracking</h2>
          <p>
            You can check your order status anytime under My Account &gt; Orders. Orders move through
            Pending &rarr; Paid &rarr; Processing &rarr; Shipped &rarr; Delivered.
          </p>
          <h2 className="text-lg font-semibold text-neutral-900">Failed or Delayed Deliveries</h2>
          <p>
            If a delivery attempt fails because we could not reach you, our support team will
            contact you via WhatsApp or phone to reschedule.
          </p>
        </div>
      </div>
    </div>
  );
}
