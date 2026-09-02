import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import ProductForm from "@/components/admin/ProductForm";

export const dynamic = "force-dynamic";

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const product = await prisma.product.findUnique({ where: { id: params.id } });
  if (!product) notFound();

  return (
    <div>
      <h1 className="text-2xl font-bold">Edit Product</h1>
      <div className="mt-6">
        <ProductForm
          initial={{
            id: product.id,
            slug: product.slug,
            name: product.name,
            description: product.description,
            material: product.material,
            sizeGuide: product.sizeGuide ?? "",
            price: product.price,
            discountPrice: product.discountPrice,
            gender: product.gender,
            category: product.category,
            sizesArr: product.sizes,
            colorsArr: product.colors,
            imagesArr: product.images,
            stock: product.stock,
            isActive: product.isActive,
            isFeatured: product.isFeatured,
            isNewArrival: product.isNewArrival,
            isBestSeller: product.isBestSeller,
          }}
        />
      </div>
    </div>
  );
}
