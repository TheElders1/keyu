"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CATEGORY_LIST, GENDER_LIST } from "@/lib/categories";

export interface ProductFormValues {
  id?: string;
  slug: string;
  name: string;
  description: string;
  material: string;
  sizeGuide: string;
  price: number;
  discountPrice: number | null;
  gender: string;
  category: string;
  sizes: string;
  colors: string;
  images: string;
  stock: number;
  isActive: boolean;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
}

const emptyValues: ProductFormValues = {
  slug: "",
  name: "",
  description: "",
  material: "",
  sizeGuide: "",
  price: 0,
  discountPrice: null,
  gender: "UNISEX",
  category: "TSHIRTS",
  sizes: "",
  colors: "",
  images: "",
  stock: 0,
  isActive: true,
  isFeatured: false,
  isNewArrival: false,
  isBestSeller: false,
};

function toCsv(list: string[]) {
  return list.join(", ");
}
function fromCsv(value: string) {
  return value.split(",").map((s) => s.trim()).filter(Boolean);
}

export default function ProductForm({
  initial,
}: {
  initial?: Partial<ProductFormValues> & { sizesArr?: string[]; colorsArr?: string[]; imagesArr?: string[] };
}) {
  const router = useRouter();
  const [form, setForm] = useState<ProductFormValues>({
    ...emptyValues,
    ...initial,
    sizes: initial?.sizesArr ? toCsv(initial.sizesArr) : initial?.sizes ?? "",
    colors: initial?.colorsArr ? toCsv(initial.colorsArr) : initial?.colors ?? "",
    images: initial?.imagesArr ? toCsv(initial.imagesArr) : initial?.images ?? "",
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const payload = {
      slug: form.slug.trim().toLowerCase().replace(/\s+/g, "-"),
      name: form.name,
      description: form.description,
      material: form.material,
      sizeGuide: form.sizeGuide || undefined,
      price: Number(form.price),
      discountPrice: form.discountPrice ? Number(form.discountPrice) : null,
      gender: form.gender,
      category: form.category,
      sizes: fromCsv(form.sizes),
      colors: fromCsv(form.colors),
      images: fromCsv(form.images),
      stock: Number(form.stock),
      isActive: form.isActive,
      isFeatured: form.isFeatured,
      isNewArrival: form.isNewArrival,
      isBestSeller: form.isBestSeller,
    };

    const url = form.id ? `/api/admin/products/${form.id}` : "/api/admin/products";
    const method = form.id ? "PATCH" : "POST";

    const res = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    setSaving(false);

    if (!res.ok) {
      const json = await res.json();
      setError(typeof json.error === "string" ? json.error : "Could not save product.");
      return;
    }

    router.push("/admin/products");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="prod-name" className="label">Name</label>
          <input id="prod-name" required className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </div>
        <div>
          <label htmlFor="prod-slug" className="label">Slug (URL)</label>
          <input id="prod-slug" required className="input" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="e.g. oversized-vintage-tee" />
        </div>
      </div>

      <div>
        <label htmlFor="prod-description" className="label">Description</label>
        <textarea id="prod-description" required className="input" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="prod-material" className="label">Material / Fabric</label>
          <input id="prod-material" required className="input" value={form.material} onChange={(e) => setForm({ ...form, material: e.target.value })} />
        </div>
        <div>
          <label htmlFor="prod-gender" className="label">Gender</label>
          <select id="prod-gender" className="input" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
            {GENDER_LIST.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="prod-category" className="label">Category</label>
        <select id="prod-category" className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
          {CATEGORY_LIST.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="prod-sizeGuide" className="label">Size Guide (optional)</label>
        <input id="prod-sizeGuide" className="input" value={form.sizeGuide} onChange={(e) => setForm({ ...form, sizeGuide: e.target.value })} />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="prod-price" className="label">Price (₦)</label>
          <input id="prod-price" required type="number" min={0} className="input" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} />
        </div>
        <div>
          <label htmlFor="prod-discountPrice" className="label">Discount Price (₦, optional)</label>
          <input id="prod-discountPrice" type="number" min={0} className="input" value={form.discountPrice ?? ""} onChange={(e) => setForm({ ...form, discountPrice: e.target.value ? Number(e.target.value) : null })} />
        </div>
      </div>

      <div>
        <label htmlFor="prod-sizes" className="label">Sizes (comma separated)</label>
        <input id="prod-sizes" required className="input" value={form.sizes} onChange={(e) => setForm({ ...form, sizes: e.target.value })} placeholder="M, L, XL, XXL" />
      </div>
      <div>
        <label htmlFor="prod-colors" className="label">Colours (comma separated)</label>
        <input id="prod-colors" required className="input" value={form.colors} onChange={(e) => setForm({ ...form, colors: e.target.value })} placeholder="Black, Sand" />
      </div>
      <div>
        <label htmlFor="prod-images" className="label">Image URLs (comma separated)</label>
        <textarea id="prod-images" required className="input" rows={2} value={form.images} onChange={(e) => setForm({ ...form, images: e.target.value })} placeholder="https://.../image1.jpg, https://.../image2.jpg" />
        <p className="mt-1 text-xs text-neutral-500">Paste hosted image URLs. A dedicated image upload can be added later (e.g. Cloudinary).</p>
      </div>

      <div>
        <label htmlFor="prod-stock" className="label">Stock Quantity</label>
        <input id="prod-stock" required type="number" min={0} className="input max-w-[160px]" value={form.stock} onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })} />
      </div>

      <div className="flex flex-wrap gap-4 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" checked={form.isActive} onChange={(e) => setForm({ ...form, isActive: e.target.checked })} /> Active (visible on store)</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={form.isFeatured} onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} /> Featured</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={form.isNewArrival} onChange={(e) => setForm({ ...form, isNewArrival: e.target.checked })} /> New Arrival</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={form.isBestSeller} onChange={(e) => setForm({ ...form, isBestSeller: e.target.checked })} /> Best Seller</label>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button type="submit" disabled={saving} className="btn-primary">
        {saving ? "Saving..." : form.id ? "Save Changes" : "Create Product"}
      </button>
    </form>
  );
}
