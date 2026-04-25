"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginAction } from "./actions";

export function LoginForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setErr(null);
    const r = await loginAction(formData);
    if (r.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      setErr(r.msg);
      setPending(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
        <input
          name="email"
          type="email"
          required
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
        <input
          name="password"
          type="password"
          required
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100"
        />
      </div>
      {err && (
        <div className="rounded-md px-3 py-2 text-sm bg-red-50 text-red-800 border border-red-200">
          {err}
        </div>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full px-4 py-2.5 bg-green-700 hover:bg-green-800 disabled:opacity-50 text-white font-semibold rounded-md transition"
      >
        {pending ? "Memproses..." : "Masuk"}
      </button>
    </form>
  );
}
