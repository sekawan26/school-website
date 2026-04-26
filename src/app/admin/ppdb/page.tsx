import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card, Table, Th, Td, EmptyState } from "@/components/admin/UI";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { formatDateTime } from "@/lib/utils";
import { deleteAdmission } from "./actions";

export const metadata = { title: "Kelola PPDB" };

export default async function AdminAdmissionsPage() {
  const items = await prisma.admission.findMany({ orderBy: { createdAt: "desc" } });
  const stats = {
    total: items.length,
    pending: items.filter((i) => i.status === "MENUNGGU").length,
    accepted: items.filter((i) => i.status === "DITERIMA").length,
    rejected: items.filter((i) => i.status === "DITOLAK").length,
  };
  return (
    <div>
      <AdminPageHeader title="Pendaftaran PPDB" subtitle={`Total: ${stats.total} · Menunggu: ${stats.pending} · Diterima: ${stats.accepted} · Ditolak: ${stats.rejected}`} />
      <Card>
        {items.length === 0 ? <EmptyState message="Belum ada pendaftar." /> : (
          <Table>
            <thead><tr><Th>No. Reg</Th><Th>Nama</Th><Th>Asal Sekolah</Th><Th>Program</Th><Th>Tanggal</Th><Th>Status</Th><Th>Aksi</Th></tr></thead>
            <tbody>
              {items.map((a) => (
                <tr key={a.id}>
                  <Td className="font-mono text-xs">{a.registrationNo}</Td>
                  <Td>
                    <div className="font-medium text-slate-900">{a.fullName}</div>
                    <div className="text-xs text-slate-500">{a.gender === "L" ? "Laki-laki" : "Perempuan"} · {a.phone}</div>
                  </Td>
                  <Td className="text-sm">{a.previousSchool}</Td>
                  <Td className="text-sm">{a.programChoice}</Td>
                  <Td className="text-xs text-slate-500">{formatDateTime(a.createdAt)}</Td>
                  <Td>
                    <span className={`text-xs px-2 py-0.5 rounded ${
                      a.status === "DITERIMA" ? "bg-green-100 text-green-800" :
                      a.status === "DITOLAK" ? "bg-red-100 text-red-800" :
                      "bg-yellow-100 text-yellow-800"
                    }`}>
                      {a.status}
                    </span>
                  </Td>
                  <Td>
                    <div className="flex gap-3 items-center">
                      <Link href={`/admin/ppdb/${a.id}`} className="text-green-700 hover:underline text-sm">Detail</Link>
                      <DeleteButton id={a.id} action={deleteAdmission} />
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Card>
    </div>
  );
}
