"use client";

import { useEffect, useState } from "react";
import { NIGERIAN_STATES } from "@/lib/site";

interface Address {
  id: string;
  label: string;
  fullName: string;
  phone: string;
  state: string;
  city: string;
  fullAddress: string;
  landmark?: string | null;
  isDefault: boolean;
}

const emptyForm = {
  label: "Home",
  fullName: "",
  phone: "",
  state: "Lagos",
  city: "",
  fullAddress: "",
  landmark: "",
  isDefault: false,
};

export default function AddressesPage() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/account/addresses");
    const json = await res.json();
    setAddresses(json.addresses ?? []);
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    await fetch("/api/account/addresses", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    setSaving(false);
    setForm(emptyForm);
    setShowForm(false);
    load();
  }

  async function handleDelete(id: string) {
    await fetch(`/api/account/addresses/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div className="container-page py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Saved Addresses</h1>
        <button className="btn-secondary" onClick={() => setShowForm((v) => !v)}>
          {showForm ? "Cancel" : "Add Address"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="card mt-6 max-w-lg space-y-4 p-6">
          <div>
            <label htmlFor="addr-label" className="label">Label</label>
            <input id="addr-label" className="input" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} />
          </div>
          <div>
            <label htmlFor="addr-fullName" className="label">Full Name</label>
            <input id="addr-fullName" required className="input" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
          </div>
          <div>
            <label htmlFor="addr-phone" className="label">Phone</label>
            <input id="addr-phone" required className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="addr-state" className="label">State</label>
              <select id="addr-state" className="input" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })}>
                {NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="addr-city" className="label">City / LGA</label>
              <input id="addr-city" required className="input" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} />
            </div>
          </div>
          <div>
            <label htmlFor="addr-fullAddress" className="label">Full Address</label>
            <input id="addr-fullAddress" required className="input" value={form.fullAddress} onChange={(e) => setForm({ ...form, fullAddress: e.target.value })} />
          </div>
          <div>
            <label htmlFor="addr-landmark" className="label">Landmark (optional)</label>
            <input id="addr-landmark" className="input" value={form.landmark} onChange={(e) => setForm({ ...form, landmark: e.target.value })} />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={form.isDefault} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })} />
            Set as default address
          </label>
          <button type="submit" disabled={saving} className="btn-primary">{saving ? "Saving..." : "Save Address"}</button>
        </form>
      )}

      <div className="mt-6 space-y-4">
        {loading ? (
          <p className="text-neutral-500">Loading...</p>
        ) : addresses.length === 0 ? (
          <p className="text-neutral-500">No saved addresses yet.</p>
        ) : (
          addresses.map((a) => (
            <div key={a.id} className="card flex items-start justify-between p-5">
              <div className="text-sm">
                <p className="font-semibold">{a.label} {a.isDefault && <span className="ml-2 rounded bg-neutral-100 px-2 py-0.5 text-xs">Default</span>}</p>
                <p>{a.fullName} · {a.phone}</p>
                <p className="text-neutral-600">{a.fullAddress}, {a.city}, {a.state}</p>
                {a.landmark && <p className="text-neutral-500">Landmark: {a.landmark}</p>}
              </div>
              <button onClick={() => handleDelete(a.id)} className="text-sm text-accent hover:underline">Remove</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
