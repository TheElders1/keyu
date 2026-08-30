import { Category } from "@prisma/client";

export const CATEGORY_LABELS: Record<Category, string> = {
  MEN: "Men",
  WOMEN: "Women",
  UNISEX: "Unisex",
  TSHIRTS: "T-Shirts",
  HOODIES: "Hoodies",
  TROUSERS: "Trousers",
  JEANS: "Jeans",
  JACKETS: "Jackets",
  SHOES: "Shoes",
  ACCESSORIES: "Accessories",
};

export const CATEGORY_LIST = Object.entries(CATEGORY_LABELS) as [Category, string][];
