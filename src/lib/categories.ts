import { Category, Gender } from "@prisma/client";

export const GENDER_LABELS: Record<Gender, string> = {
  MEN: "Men",
  WOMEN: "Women",
  UNISEX: "Unisex",
};

export const GENDER_LIST = Object.entries(GENDER_LABELS) as [Gender, string][];

export const CATEGORY_LABELS: Record<Category, string> = {
  TSHIRTS: "T-Shirts",
  HOODIES: "Hoodies",
  TROUSERS: "Trousers",
  JEANS: "Jeans",
  JACKETS: "Jackets",
  SHOES: "Shoes",
  ACCESSORIES: "Accessories",
};

export const CATEGORY_LIST = Object.entries(CATEGORY_LABELS) as [Category, string][];
