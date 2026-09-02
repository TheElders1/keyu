import { z } from "zod";

export const signupSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Enter a valid email"),
  phone: z.string().min(7, "Enter a valid phone number"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email(),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: z.string().min(8),
});

export const addressSchema = z.object({
  label: z.string().min(1).default("Home"),
  fullName: z.string().min(1),
  phone: z.string().min(7),
  state: z.string().min(1),
  city: z.string().min(1),
  fullAddress: z.string().min(1),
  landmark: z.string().optional(),
  deliveryInstructions: z.string().optional(),
  isDefault: z.boolean().optional(),
});

export const checkoutSchema = z.object({
  customerName: z.string().min(1),
  customerEmail: z.string().email(),
  customerPhone: z.string().min(7),
  customerWhatsapp: z.string().optional(),
  state: z.string().min(1),
  city: z.string().min(1),
  fullAddress: z.string().min(1),
  landmark: z.string().optional(),
  deliveryInstructions: z.string().optional(),
  discountCode: z.string().optional(),
  paymentMethod: z.enum(["PAYSTACK", "MANUAL_TRANSFER"]),
  items: z
    .array(
      z.object({
        productId: z.string(),
        size: z.string(),
        color: z.string(),
        quantity: z.number().int().positive(),
      })
    )
    .min(1, "Your cart is empty"),
});

export const productSchema = z.object({
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9-]+$/, "Slug must be lowercase letters, numbers and hyphens"),
  name: z.string().min(1),
  description: z.string().min(1),
  material: z.string().min(1),
  sizeGuide: z.string().optional(),
  price: z.number().int().positive(),
  discountPrice: z.number().int().positive().nullable().optional(),
  gender: z.enum(["MEN", "WOMEN", "UNISEX"]),
  category: z.enum([
    "TSHIRTS",
    "HOODIES",
    "TROUSERS",
    "JEANS",
    "JACKETS",
    "SHOES",
    "ACCESSORIES",
  ]),
  sizes: z.array(z.string()).min(1),
  colors: z.array(z.string()).min(1),
  images: z.array(z.string().url()).min(1),
  stock: z.number().int().min(0),
  isActive: z.boolean().optional(),
  isFeatured: z.boolean().optional(),
  isNewArrival: z.boolean().optional(),
  isBestSeller: z.boolean().optional(),
});

export const discountCodeSchema = z.object({
  code: z.string().min(3),
  type: z.enum(["PERCENT", "FIXED"]),
  value: z.number().int().positive(),
  minOrderAmount: z.number().int().positive().nullable().optional(),
  isActive: z.boolean().optional(),
  expiresAt: z.string().datetime().nullable().optional(),
});

export const shippingRateSchema = z.object({
  state: z.string().min(1),
  fee: z.number().int().min(0),
});
