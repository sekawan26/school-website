"use client";

import { useState } from "react";
import { sendContactMessage } from "./actions";

export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setStatus(null);
    const result = await sendContactMessage(formData);
    setStatus(result);
    setPending(false);
  }

  return (
    <form
      action={handleSubmit}
      className="space-y-4"
      key={status?.ok ? "reset" : "form"}
    >
      <Input name="name" label="Nama Lengkap" required />
      <Input name="email" label="Email" type="email" required />
      <Input name="subject" label="Subjek" required />
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Pesan
        </label>
        <textarea
          name="content"
          required
          rows={5}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100"
        />
      </div>
      {status && (
        <div
          className={`rounded-md px-3 py-2 text-sm ${
            status.ok
              ? "bg-green-50 text-green-800 border border-green-200"
              : "bg-red-50 text-red-800 border border-red-200"
          }`}
        >
          {status.msg}
        </div>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full inline-flex justify-center items-center px-4 py-2 bg-green-700 hover:bg-green-800 disabled:opacity-50 text-white font-semibold rounded-md transition"
      >
        {pending ? "Mengirim..." : "Kirim Pesan"}
      </button>
    </form>
  );
}

function Input({
  name,
  label,
  type = "text",
  required,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100"
      />
    </div>
  );
}
