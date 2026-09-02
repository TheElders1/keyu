-- This migration splits the old single Category enum (which mixed
-- audience like MEN/WOMEN/UNISEX with product types like TSHIRTS/HOODIES)
-- into a separate Gender field and a product-type-only Category enum.
--
-- All existing Product/Order/OrderItem/WishlistItem rows are seed/demo
-- data with no real customers, so we clear them rather than attempt a
-- lossy data migration; prisma/seed.ts recreates everything afterward.

TRUNCATE TABLE "Order", "Product" RESTART IDENTITY CASCADE;

-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MEN', 'WOMEN', 'UNISEX');

-- AlterEnum
BEGIN;
CREATE TYPE "Category_new" AS ENUM ('TSHIRTS', 'HOODIES', 'TROUSERS', 'JEANS', 'JACKETS', 'SHOES', 'ACCESSORIES');
ALTER TABLE "Product" ALTER COLUMN "category" TYPE "Category_new" USING ("category"::text::"Category_new");
ALTER TYPE "Category" RENAME TO "Category_old";
ALTER TYPE "Category_new" RENAME TO "Category";
DROP TYPE "Category_old";
COMMIT;

-- AlterTable
ALTER TABLE "Product" ADD COLUMN "gender" "Gender" NOT NULL DEFAULT 'UNISEX';
