import { getSchoolProfile } from "@/lib/school";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "./ContactForm";

export const metadata = { title: "Kontak" };

export default async function ContactPage() {
  const p = await getSchoolProfile();
  return (
    <div>
      <PageHeader title="Hubungi Kami" subtitle="Kirim pesan atau kunjungi kami" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-green-900">Informasi Kontak</h2>
            <dl className="mt-4 space-y-4">
              <Field label="Alamat" value={p.address} />
              <Field label="Telepon" value={p.phone} />
              <Field label="Email" value={p.email} />
            </dl>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h3 className="font-semibold text-slate-900">Jam Operasional</h3>
            <ul className="mt-3 text-sm text-slate-700 space-y-1">
              <li>Senin – Kamis: 07.00 – 15.30</li>
              <li>Jumat: 07.00 – 11.30</li>
              <li>Sabtu: 07.00 – 13.00</li>
              <li>Minggu: Libur</li>
            </ul>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-4">Kirim Pesan</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="text-slate-900 font-medium">{value}</dd>
    </div>
  );
}
