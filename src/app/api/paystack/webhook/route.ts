import { NextResponse } from "next/server";
import { verifyWebhookSignature } from "@/lib/paystack";
import { markOrderPaidByReference } from "@/lib/order-status";

// Paystack webhook: https://paystack.com/docs/payments/webhooks/
export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-paystack-signature");

  if (!verifyWebhookSignature(rawBody, signature)) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(rawBody);

  if (event.event === "charge.success") {
    const reference = event.data.reference as string;
    await markOrderPaidByReference(reference);
  }

  return NextResponse.json({ received: true });
}
