import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card } from "@/components/admin/UI";
import { formatDate, formatDateTime } from "@/lib/utils";
import { updateAdmissionStatus } from "../actions";

export const metadata = { title: "Detail PPDB" };

export default async function AdmissionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const a = await prisma.admission.findUnique({ where: { id } });
  if (!a) notFound();

  return (
    <div className="max-w-3xl">
      <AdminPageHeader title="Detail Pendaftaran" subtitle={a.registrationNo} />
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h2 className="text-lg font-bold mb-4">Data Calon Siswa</h2>
          <dl className="grid sm:grid-cols-2 gap-4 text-sm">
            <Item label="Nama Lengkap" value={a.fullName} />
            <Item label="Jenis Kelamin" value={a.gender === "L" ? "Laki-laki" : "Perempuan"} />
            <Item label="Tempat Lahir" value={a.birthPlace ?? "-"} />
            <Item label="Tanggal Lahir" value={a.birthDate ? formatDate(a.birthDate) : "-"} />
            <Item label="Asal Sekolah" value={a.previousSchool} />
            <Item label="Program Pilihan" value={a.programChoice} />
            <Item label="No. HP" value={a.phone} />
            <Item label="Email" value={a.email ?? "-"} />
            <Item label="Nama Orang Tua" value={a.parentName} />
            <Item label="HP Orang Tua" value={a.parentPhone} />
          </dl>
          <div className="mt-4">
            <div className="text-xs text-slate-500">Alamat</div>
            <div className="text-slate-900">{a.address}</div>
          </div>
          {a.notes && (
            <div className="mt-4">
              <div className="text-xs text-slate-500">Catatan</div>
              <div className="text-slate-900">{a.notes}</div>
            </div>
          )}
          <div className="mt-4 text-xs text-slate-500">
            Mendaftar pada: {formatDateTime(a.createdAt)}
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-bold mb-4">Status Pendaftaran</h2>
          <div className="mb-4">
            <span className={`inline-block text-sm px-3 py-1 rounded font-semibold ${
              a.status === "DITERIMA" ? "bg-green-100 text-green-800" :
              a.status === "DITOLAK" ? "bg-red-100 text-red-800" :
              "bg-yellow-100 text-yellow-800"
            }`}>
              {a.status}
            </span>
          </div>
          <form action={updateAdmissionStatus} className="space-y-3">
            <input type="hidden" name="id" value={a.id} />
            <label className="block text-sm font-medium text-slate-700">Ubah Status</label>
            <select
              name="status"
              defaultValue={a.status}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="MENUNGGU">Menunggu</option>
              <option value="DITERIMA">Diterima</option>
              <option value="DITOLAK">Ditolak</option>
            </select>
            <button
              type="submit"
              className="w-full px-4 py-2 bg-green-700 hover:bg-green-800 text-white text-sm font-semibold rounded-md"
            >
              Simpan Status
            </button>
          </form>
          <Link href="/admin/ppdb" className="block text-sm text-slate-500 hover:text-slate-900 mt-4">
            ← Kembali
          </Link>
        </Card>
      </div>
    </div>
  );
}

function Item({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs text-slate-500">{label}</dt>
      <dd className="text-slate-900 font-medium">{value}</dd>
    </div>
  );
}
