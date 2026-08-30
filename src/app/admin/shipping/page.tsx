"use client";

import { useEffect, useState } from "react";
import { NIGERIAN_STATES } from "@/lib/site";

interface Rate { id: string; state: string; fee: number }
interface Settings { freeShippingEnabled: boolean; freeShippingMinOrder: number | null; defaultShippingFee: number }

export default function AdminShippingPage() {
  const [rates, setRates] = useState<Rate[]>([]);
  const [settings, setSettings] = useState<Settings>({ freeShippingEnabled: true, freeShippingMinOrder: null, defaultShippingFee: 3000 });
  const [newRate, setNewRate] = useState({ state: NIGERIAN_STATES[0], fee: 2000 });
  const [savingSettings, setSavingSettings] = useState(false);
  const [savingRate, setSavingRate] = useState(false);

  async function load() {
    const [ratesRes, settingsRes] = await Promise.all([
      fetch("/api/admin/shipping-rates").then((r) => r.json()),
      fetch("/api/admin/settings").then((r) => r.json()),
    ]);
    setRates(ratesRes.rates ?? []);
    if (settingsRes.settings) setSettings(settingsRes.settings);
  }

  useEffect(() => { load(); }, []);

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    setSavingSettings(true);
    await fetch("/api/admin/settings", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(settings),
    });
    setSavingSettings(false);
  }

  async function addRate(e: React.FormEvent) {
    e.preventDefault();
    setSavingRate(true);
    await fetch("/api/admin/shipping-rates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newRate),
    });
    setSavingRate(false);
    load();
  }

  async function deleteRate(id: string) {
    await fetch(`/api/admin/shipping-rates/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Shipping &amp; Settings</h1>

      <form onSubmit={saveSettings} className="card mt-6 max-w-lg space-y-4 p-6">
        <h2 className="font-semibold">Free Shipping Promotion</h2>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" checked={settings.freeShippingEnabled} onChange={(e) => setSettings({ ...settings, freeShippingEnabled: e.target.checked })} />
          Enable first-order free shipping
        </label>
        <div>
          <label htmlFor="freeShippingMinOrder" className="label">Also free shipping above order amount (₦, optional)</label>
          <input
            id="freeShippingMinOrder"
            type="number"
            min={0}
            className="input"
            value={settings.freeShippingMinOrder ?? ""}
            onChange={(e) => setSettings({ ...settings, freeShippingMinOrder: e.target.value ? Number(e.target.value) : null })}
          />
        </div>
        <div>
          <label htmlFor="defaultShippingFee" className="label">Default Shipping Fee (₦, for states without a custom rate)</label>
          <input
            id="defaultShippingFee"
            type="number"
            min={0}
            className="input"
            value={settings.defaultShippingFee}
            onChange={(e) => setSettings({ ...settings, defaultShippingFee: Number(e.target.value) })}
          />
        </div>
        <button type="submit" disabled={savingSettings} className="btn-primary">{savingSettings ? "Saving..." : "Save Settings"}</button>
      </form>

      <div className="card mt-6 max-w-lg p-6">
        <h2 className="mb-4 font-semibold">Shipping Fees by State</h2>
        <form onSubmit={addRate} className="mb-4 flex flex-wrap items-end gap-3">
          <div>
            <label htmlFor="rate-state" className="label">State</label>
            <select id="rate-state" className="input" value={newRate.state} onChange={(e) => setNewRate({ ...newRate, state: e.target.value })}>
              {NIGERIAN_STATES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="rate-fee" className="label">Fee (₦)</label>
            <input id="rate-fee" type="number" min={0} className="input w-32" value={newRate.fee} onChange={(e) => setNewRate({ ...newRate, fee: Number(e.target.value) })} />
          </div>
          <button type="submit" disabled={savingRate} className="btn-secondary">{savingRate ? "Saving..." : "Set Rate"}</button>
        </form>

        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-neutral-200 text-neutral-500">
              <th className="py-2">State</th>
              <th className="py-2">Fee</th>
              <th className="py-2"></th>
            </tr>
          </thead>
          <tbody>
            {rates.map((r) => (
              <tr key={r.id} className="border-b border-neutral-100">
                <td className="py-2">{r.state}</td>
                <td className="py-2">₦{r.fee.toLocaleString()}</td>
                <td className="py-2 text-right">
                  <button onClick={() => deleteRate(r.id)} className="text-red-600 hover:underline">Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
