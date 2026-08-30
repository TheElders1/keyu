"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ResetPasswordPage() {
  return (
    <Suspense>
      <ResetPasswordForm />
    </Suspense>
  );
}

function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });
    const json = await res.json();
    setSubmitting(false);
    if (!res.ok) {
      setError(json.error || "Could not reset password.");
      return;
    }
    setDone(true);
  }

  if (!token) {
    return (
      <div className="container-page max-w-md py-16 text-center">
        <h1 className="text-2xl font-bold">Missing reset token</h1>
        <p className="mt-2 text-neutral-600">Please use the link from your password reset email.</p>
      </div>
    );
  }

  if (done) {
    return (
      <div className="container-page max-w-md py-16 text-center">
        <h1 className="text-2xl font-bold text-green-700">Password Updated</h1>
        <p className="mt-2 text-neutral-600">You can now log in with your new password.</p>
        <Link href="/login" className="btn-primary mt-6 inline-flex">Go to Login</Link>
      </div>
    );
  }

  return (
    <div className="container-page max-w-md py-16">
      <h1 className="text-2xl font-bold">Set a new password</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="password" className="label">New Password</label>
          <input id="password" required type="password" minLength={8} className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={submitting} className="btn-primary w-full">
          {submitting ? "Saving..." : "Reset Password"}
        </button>
      </form>
    </div>
  );
}
