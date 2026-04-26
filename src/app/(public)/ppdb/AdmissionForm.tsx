"use client";

import { useState } from "react";
import { submitAdmission } from "./actions";

type Program = { id: string; name: string };

export function AdmissionForm({ programs }: { programs: Program[] }) {
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<
    | { ok: true; registrationNo: string }
    | { ok: false; msg: string }
    | null
  >(null);

  async function handleSubmit(formData: FormData) {
    setPending(true);
    setResult(null);
    const r = await submitAdmission(formData);
    setResult(r);
    setPending(false);
  }

  if (result?.ok) {
    return (
      <div className="bg-green-50 border border-green-300 rounded-xl p-6 text-center">
        <h3 className="text-2xl font-bold text-green-900">
          Pendaftaran Berhasil!
        </h3>
        <p className="text-slate-700 mt-2">Nomor pendaftaran Anda:</p>
        <div className="text-3xl font-mono font-bold text-green-700 my-4">
          {result.registrationNo}
        </div>
        <p className="text-sm text-slate-600">
          Simpan nomor ini. Tim kami akan menghubungi Anda untuk tahap berikutnya.
        </p>
        <button
          onClick={() => setResult(null)}
          className="mt-6 px-4 py-2 bg-green-700 hover:bg-green-800 text-white rounded-md"
        >
          Daftar Lagi
        </button>
      </div>
    );
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <Field name="fullName" label="Nama Lengkap" required />
        <Select name="gender" label="Jenis Kelamin" required options={[
          { value: "L", label: "Laki-laki" },
          { value: "P", label: "Perempuan" },
        ]} />
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field name="birthPlace" label="Tempat Lahir" />
        <Field name="birthDate" label="Tanggal Lahir" type="date" />
      </div>
      <Field name="address" label="Alamat Lengkap" required />
      <div className="grid sm:grid-cols-2 gap-4">
        <Field name="phone" label="No. HP / WA" required />
        <Field name="email" label="Email" type="email" />
      </div>
      <Field name="previousSchool" label="Asal SMP/MTs" required />
      <div className="grid sm:grid-cols-2 gap-4">
        <Field name="parentName" label="Nama Orang Tua/Wali" required />
        <Field name="parentPhone" label="No. HP Orang Tua" required />
      </div>
      <Select
        name="programChoice"
        label="Program Pilihan"
        required
        options={programs.map((p) => ({ value: p.name, label: p.name }))}
      />
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Catatan (opsional)
        </label>
        <textarea
          name="notes"
          rows={3}
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100"
        />
      </div>
      {result && !result.ok && (
        <div className="rounded-md px-3 py-2 text-sm bg-red-50 text-red-800 border border-red-200">
          {result.msg}
        </div>
      )}
      <button
        type="submit"
        disabled={pending}
        className="w-full px-4 py-3 bg-green-700 hover:bg-green-800 disabled:opacity-50 text-white font-semibold rounded-md transition"
      >
        {pending ? "Mengirim..." : "Kirim Pendaftaran"}
      </button>
    </form>
  );
}

function Field({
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

function Select({
  name,
  label,
  options,
  required,
}: {
  name: string;
  label: string;
  options: { value: string; label: string }[];
  required?: boolean;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <select
        name={name}
        required={required}
        defaultValue=""
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100"
      >
        <option value="" disabled>-- Pilih --</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}
