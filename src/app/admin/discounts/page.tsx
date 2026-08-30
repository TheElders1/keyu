"use client";

import { useEffect, useState } from "react";

interface Discount {
  id: string;
  code: string;
  type: "PERCENT" | "FIXED";
  value: number;
  minOrderAmount: number | null;
  isActive: boolean;
  expiresAt: string | null;
}

const emptyForm = { code: "", type: "PERCENT" as "PERCENT" | "FIXED", value: 10, minOrderAmount: "", expiresAt: "" };

export default function AdminDiscountsPage() {
  const [discounts, setDiscounts] = useState<Discount[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const res = await fetch("/api/admin/discounts");
    const json = await res.json();
    setDiscounts(json.discounts ?? []);
  }

  useEffect(() => { load(); }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const res = await fetch("/api/admin/discounts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        code: form.code,
        type: form.type,
        value: Number(form.value),
        minOrderAmount: form.minOrderAmount ? Number(form.minOrderAmount) : null,
        expiresAt: form.expiresAt ? new Date(form.expiresAt).toISOString() : null,
      }),
    });
    setSaving(false);
    if (!res.ok) {
      const json = await res.json();
      setError(typeof json.error === "string" ? json.error : "Could not create discount code.");
      return;
    }
    setForm(emptyForm);
    setShowForm(false);
    load();
  }

  async function toggleActive(id: string, isActive: boolean) {
    await fetch(`/api/admin/discounts/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !isActive }),
    });
    load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this discount code?")) return;
    await fetch(`/api/admin/discounts/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Discount Codes</h1>
        <button className="btn-secondary" onClick={() => setShowForm((v) => !v)}>
          {showForm ? "Cancel" : "Add Code"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card mt-6 max-w-lg space-y-4 p-6">
          <div>
            <label htmlFor="disc-code" className="label">Code</label>
            <input id="disc-code" required className="input uppercase" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} placeholder="WELCOME10" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="disc-type" className="label">Type</label>
              <select id="disc-type" className="input" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as "PERCENT" | "FIXED" })}>
                <option value="PERCENT">Percentage (%)</option>
                <option value="FIXED">Fixed Amount (₦)</option>
              </select>
            </div>
            <div>
              <label htmlFor="disc-value" className="label">Value</label>
              <input id="disc-value" required type="number" min={1} className="input" value={form.value} onChange={(e) => setForm({ ...form, value: Number(e.target.value) })} />
            </div>
          </div>
          <div>
            <label htmlFor="disc-minOrder" className="label">Minimum Order Amount (₦, optional)</label>
            <input id="disc-minOrder" type="number" min={0} className="input" value={form.minOrderAmount} onChange={(e) => setForm({ ...form, minOrderAmount: e.target.value })} />
          </div>
          <div>
            <label htmlFor="disc-expiresAt" className="label">Expiry Date (optional)</label>
            <input id="disc-expiresAt" type="date" className="input" value={form.expiresAt} onChange={(e) => setForm({ ...form, expiresAt: e.target.value })} />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button type="submit" disabled={saving} className="btn-primary">{saving ? "Saving..." : "Create Code"}</button>
        </form>
      )}

      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 text-neutral-500">
              <th className="py-2">Code</th>
              <th className="py-2">Discount</th>
              <th className="py-2">Min Order</th>
              <th className="py-2">Expires</th>
              <th className="py-2">Status</th>
              <th className="py-2"></th>
            </tr>
          </thead>
          <tbody>
            {discounts.map((d) => (
              <tr key={d.id} className="border-b border-neutral-100">
                <td className="py-3 font-mono">{d.code}</td>
                <td className="py-3">{d.type === "PERCENT" ? `${d.value}%` : `₦${d.value.toLocaleString()}`}</td>
                <td className="py-3">{d.minOrderAmount ? `₦${d.minOrderAmount.toLocaleString()}` : "-"}</td>
                <td className="py-3">{d.expiresAt ? new Date(d.expiresAt).toLocaleDateString() : "Never"}</td>
                <td className="py-3">
                  <button onClick={() => toggleActive(d.id, d.isActive)} className={`rounded-full px-2 py-1 text-xs ${d.isActive ? "bg-green-100 text-green-800" : "bg-neutral-200 text-neutral-600"}`}>
                    {d.isActive ? "Active" : "Disabled"}
                  </button>
                </td>
                <td className="py-3 text-right">
                  <button onClick={() => remove(d.id)} className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
            {discounts.length === 0 && (
              <tr><td colSpan={6} className="py-6 text-center text-neutral-500">No discount codes yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
