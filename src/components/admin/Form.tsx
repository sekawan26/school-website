import Link from "next/link";

export function FormField({
  name,
  label,
  type = "text",
  required,
  defaultValue,
  placeholder,
}: {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  defaultValue?: string | number | null;
  placeholder?: string;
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
        defaultValue={defaultValue ?? undefined}
        placeholder={placeholder}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100"
      />
    </div>
  );
}

export function FormTextarea({
  name,
  label,
  required,
  defaultValue,
  rows = 4,
}: {
  name: string;
  label: string;
  required?: boolean;
  defaultValue?: string | null;
  rows?: number;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <textarea
        name={name}
        required={required}
        defaultValue={defaultValue ?? undefined}
        rows={rows}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100"
      />
    </div>
  );
}

export function FormSelect({
  name,
  label,
  required,
  defaultValue,
  options,
  placeholder = "-- Pilih --",
}: {
  name: string;
  label: string;
  required?: boolean;
  defaultValue?: string | null;
  options: { value: string; label: string }[];
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label} {required && <span className="text-red-600">*</span>}
      </label>
      <select
        name={name}
        required={required}
        defaultValue={defaultValue ?? ""}
        className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-green-600 focus:outline-none focus:ring-2 focus:ring-green-100"
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
}

export function FormCheckbox({
  name,
  label,
  defaultChecked,
}: {
  name: string;
  label: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-center gap-2 text-sm text-slate-700">
      <input
        name={name}
        type="checkbox"
        defaultChecked={defaultChecked}
        className="h-4 w-4 rounded border-slate-300 text-green-700 focus:ring-green-600"
      />
      {label}
    </label>
  );
}

export function FormActions({
  cancelHref,
  submitLabel = "Simpan",
}: {
  cancelHref: string;
  submitLabel?: string;
}) {
  return (
    <div className="flex items-center justify-end gap-2 pt-2">
      <Link
        href={cancelHref}
        className="px-4 py-2 text-sm text-slate-600 hover:text-slate-900"
      >
        Batal
      </Link>
      <button
        type="submit"
        className="px-4 py-2 bg-green-700 hover:bg-green-800 text-white text-sm font-semibold rounded-md transition"
      >
        {submitLabel}
      </button>
    </div>
  );
}


