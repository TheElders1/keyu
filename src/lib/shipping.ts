import { prisma } from "@/lib/prisma";

export interface ShippingQuote {
  fee: number;
  freeShippingApplied: boolean;
  reason?: string;
}

/**
 * Computes the shipping fee for an order.
 * Free shipping is granted when:
 *  - the feature is enabled in Settings, AND
 *  - the customer is logged in and has not used their first-order free shipping yet, OR
 *  - the subtotal meets the configured free shipping minimum (if set).
 */
export async function calculateShipping(params: {
  state: string;
  subtotal: number;
  userHasUsedFreeShipping: boolean | null;
  isLoggedIn: boolean;
}): Promise<ShippingQuote> {
  const settings = await prisma.settings.findUnique({ where: { id: 1 } });
  const rate = await prisma.shippingRate.findUnique({ where: { state: params.state } });
  const baseFee = rate?.fee ?? settings?.defaultShippingFee ?? 3000;

  if (settings?.freeShippingEnabled) {
    if (params.isLoggedIn && !params.userHasUsedFreeShipping) {
      return { fee: 0, freeShippingApplied: true, reason: "first_order" };
    }
    if (
      settings.freeShippingMinOrder != null &&
      params.subtotal >= settings.freeShippingMinOrder
    ) {
      return { fee: 0, freeShippingApplied: true, reason: "min_order" };
    }
  }

  return { fee: baseFee, freeShippingApplied: false };
}
