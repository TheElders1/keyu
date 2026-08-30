import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { verifyTransaction } from "@/lib/paystack";
import { markOrderPaidByReference } from "@/lib/order-status";
import { formatNaira } from "@/lib/money";
import { site, whatsappLink } from "@/lib/site";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: { reference?: string; trxref?: string; order?: string; manual?: string };
}

export default async function CheckoutSuccessPage({ searchParams }: Props) {
  const reference = searchParams.reference || searchParams.trxref;

  if (reference) {
    try {
      const verification = await verifyTransaction(reference);
      if (verification.data.status === "success") {
        await markOrderPaidByReference(reference);
      }
    } catch {
      // Webhook will reconcile status shortly even if verification here fails.
    }

    const order = await prisma.order.findUnique({ where: { paystackReference: reference } });

    if (!order) {
      return <NotFoundState />;
    }

    return (
      <div className="container-page max-w-xl py-16 text-center">
        {order.status === "PAID" ? (
          <>
            <h1 className="text-2xl font-bold text-green-700">Payment Successful 🎉</h1>
            <p className="mt-2 text-neutral-600">
              Thank you! Your order <strong>{order.orderNumber}</strong> has been confirmed.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-2xl font-bold">We&apos;re confirming your payment</h1>
            <p className="mt-2 text-neutral-600">
              Order <strong>{order.orderNumber}</strong> is being verified. This page will update automatically once confirmed — you&apos;ll also get updates by email.
            </p>
          </>
        )}
        <p className="mt-4 text-lg font-semibold">{formatNaira(order.total)}</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/account/orders" className="btn-primary">View My Orders</Link>
          <Link href="/shop" className="btn-outline">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  if (searchParams.order && searchParams.manual) {
    const order = await prisma.order.findUnique({ where: { orderNumber: searchParams.order } });
    if (!order) return <NotFoundState />;

    return (
      <div className="container-page max-w-xl py-16 text-center">
        <h1 className="text-2xl font-bold">Order Received — Awaiting Payment</h1>
        <p className="mt-2 text-neutral-600">
          Order <strong>{order.orderNumber}</strong> for <strong>{formatNaira(order.total)}</strong> has been created.
          Please complete payment via bank transfer:
        </p>
        <div className="card mx-auto mt-6 max-w-sm p-6 text-left text-sm">
          <p><strong>Account Name:</strong> {site.bank.accountName}</p>
          <p><strong>Bank:</strong> {site.bank.bankName}</p>
          <p><strong>Account Number:</strong> {site.bank.accountNumber}</p>
        </div>
        <a
          href={whatsappLink(`Hello Tumbler Stores, I just made a bank transfer for order ${order.orderNumber} (${formatNaira(order.total)}). Here is my payment receipt.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary mt-6 inline-flex bg-[#25D366] hover:bg-[#1ebc59]"
        >
          Send Receipt on WhatsApp
        </a>
        <p className="mt-3 text-xs text-neutral-500">
          Your order status will be updated to Paid once we confirm your transfer.
        </p>
      </div>
    );
  }

  return <NotFoundState />;
}

function NotFoundState() {
  return (
    <div className="container-page max-w-xl py-16 text-center">
      <h1 className="text-2xl font-bold">Order not found</h1>
      <p className="mt-2 text-neutral-600">We couldn&apos;t find details for this order.</p>
      <Link href="/shop" className="btn-primary mt-6 inline-flex">Continue Shopping</Link>
    </div>
  );
}
