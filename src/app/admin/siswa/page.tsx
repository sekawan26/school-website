import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card, Table, Th, Td, EmptyState } from "@/components/admin/UI";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteStudent } from "./actions";

export const metadata = { title: "Kelola Siswa" };

export default async function AdminStudentsPage() {
  const items = await prisma.student.findMany({ orderBy: [{ className: "asc" }, { name: "asc" }] });
  return (
    <div>
      <AdminPageHeader title="Kelola Siswa" subtitle={`${items.length} siswa terdata`} action={{ href: "/admin/siswa/new", label: "Siswa Baru" }} />
      <Card>
        {items.length === 0 ? <EmptyState message="Belum ada data siswa." /> : (
          <Table>
            <thead><tr><Th>NIS</Th><Th>Nama</Th><Th>JK</Th><Th>Kelas</Th><Th>Status</Th><Th>Aksi</Th></tr></thead>
            <tbody>
              {items.map((s) => (
                <tr key={s.id}>
                  <Td className="font-mono text-xs">{s.nis}</Td>
                  <Td className="font-medium text-slate-900">{s.name}</Td>
                  <Td>{s.gender}</Td>
                  <Td>{s.className}</Td>
                  <Td>
                    <span className={`text-xs px-2 py-0.5 rounded ${s.status === "AKTIF" ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-700"}`}>
                      {s.status}
                    </span>
                  </Td>
                  <Td>
                    <div className="flex gap-3 items-center">
                      <Link href={`/admin/siswa/${s.id}/edit`} className="text-green-700 hover:underline text-sm">Edit</Link>
                      <DeleteButton id={s.id} action={deleteStudent} />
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
