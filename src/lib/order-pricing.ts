import { prisma } from "@/lib/prisma";
import { calculateShipping } from "@/lib/shipping";

export interface OrderPricing {
  subtotal: number;
  shippingFee: number;
  freeShippingApplied: boolean;
  discountAmount: number;
  discountCodeValid: boolean;
  discountError?: string;
  total: number;
}

export async function computeOrderPricing(params: {
  state: string;
  subtotal: number;
  discountCode?: string | null;
  isLoggedIn: boolean;
  userHasUsedFreeShipping: boolean | null;
}): Promise<OrderPricing> {
  const { fee, freeShippingApplied } = await calculateShipping({
    state: params.state,
    subtotal: params.subtotal,
    userHasUsedFreeShipping: params.userHasUsedFreeShipping,
    isLoggedIn: params.isLoggedIn,
  });

  let discountAmount = 0;
  let discountCodeValid = false;
  let discountError: string | undefined;

  if (params.discountCode) {
    const discount = await prisma.discountCode.findUnique({
      where: { code: params.discountCode.trim().toUpperCase() },
    });

    if (!discount || !discount.isActive) {
      discountError = "Invalid discount code";
    } else if (discount.expiresAt && discount.expiresAt < new Date()) {
      discountError = "This discount code has expired";
    } else if (discount.minOrderAmount && params.subtotal < discount.minOrderAmount) {
      discountError = `This code requires a minimum order of ₦${discount.minOrderAmount.toLocaleString()}`;
    } else {
      discountCodeValid = true;
      discountAmount =
        discount.type === "PERCENT"
          ? Math.round((params.subtotal * discount.value) / 100)
          : Math.min(discount.value, params.subtotal);
    }
  }

  const total = Math.max(0, params.subtotal + fee - discountAmount);

  return {
    subtotal: params.subtotal,
    shippingFee: fee,
    freeShippingApplied,
    discountAmount,
    discountCodeValid,
    discountError,
    total,
  };
}
