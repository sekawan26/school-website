import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/PageHeader";
import { AdmissionForm } from "./AdmissionForm";

export const metadata = { title: "PPDB Online" };

export default async function PpdbPage() {
  const programs = await prisma.program.findMany({ orderBy: { order: "asc" } });
  return (
    <div>
      <PageHeader
        title="Penerimaan Peserta Didik Baru"
        subtitle="Pendaftaran online tahun ajaran berjalan"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-2">Formulir Pendaftaran</h2>
          <p className="text-sm text-slate-600 mb-6">
            Isi data berikut dengan benar. Anda akan menerima nomor pendaftaran setelah submit.
          </p>
          <AdmissionForm programs={programs.map((p) => ({ id: p.id, name: p.name }))} />
        </div>
        <aside className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h3 className="font-semibold text-green-900">Persyaratan</h3>
            <ul className="list-disc list-inside text-sm text-slate-700 mt-3 space-y-1">
              <li>Lulusan SMP/MTs sederajat</li>
              <li>Foto copy ijazah / SKL</li>
              <li>Foto copy akta kelahiran</li>
              <li>Foto copy KK & KTP orang tua</li>
              <li>Pas foto 3x4 (3 lembar)</li>
            </ul>
          </div>
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
            <h3 className="font-semibold text-yellow-900">Alur Pendaftaran</h3>
            <ol className="list-decimal list-inside text-sm text-slate-700 mt-3 space-y-1">
              <li>Isi formulir online</li>
              <li>Catat nomor pendaftaran</li>
              <li>Datang ke madrasah membawa berkas</li>
              <li>Tes seleksi & wawancara</li>
              <li>Pengumuman & daftar ulang</li>
            </ol>
          </div>
        </aside>
      </div>
    </div>
  );
}
