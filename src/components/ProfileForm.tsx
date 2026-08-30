"use client";

import { useState } from "react";

export default function ProfileForm({
  initial,
}: {
  initial: { firstName: string; lastName: string; phone: string; email: string };
}) {
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    const res = await fetch("/api/account/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstName: form.firstName, lastName: form.lastName, phone: form.phone }),
    });
    setSaving(false);
    setMessage(res.ok ? "Profile updated." : "Could not update profile.");
  }

  return (
    <form onSubmit={handleSubmit} className="card max-w-md space-y-4 p-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">First Name</label>
          <input className="input" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
        </div>
        <div>
          <label className="label">Last Name</label>
          <input className="input" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
        </div>
      </div>
      <div>
        <label className="label">Email</label>
        <input className="input bg-neutral-100" value={form.email} disabled />
      </div>
      <div>
        <label className="label">Phone</label>
        <input className="input" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
      </div>
      {message && <p className="text-sm text-neutral-600">{message}</p>}
      <button type="submit" disabled={saving} className="btn-primary">
        {saving ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
