"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteProductButton({ productId }: { productId: string }) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  async function handleDelete() {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    setDeleting(true);
    const res = await fetch(`/api/admin/products/${productId}`, { method: "DELETE" });
    setDeleting(false);
    if (!res.ok) {
      const json = await res.json();
      alert(json.error || "Could not delete product.");
      return;
    }
    router.refresh();
  }

  return (
    <button onClick={handleDelete} disabled={deleting} className="text-red-600 hover:underline">
      {deleting ? "Deleting..." : "Delete"}
    </button>
  );
}
