import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card, Table, Th, Td, EmptyState } from "@/components/admin/UI";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteSubject } from "./actions";

export const metadata = { title: "Kelola Mata Pelajaran" };

export default async function AdminSubjectsPage() {
  const items = await prisma.subject.findMany({ orderBy: { code: "asc" } });
  return (
    <div>
      <AdminPageHeader title="Kelola Mata Pelajaran" action={{ href: "/admin/mata-pelajaran/new", label: "Mapel Baru" }} />
      <Card>
        {items.length === 0 ? <EmptyState message="Belum ada mata pelajaran." /> : (
          <Table>
            <thead><tr><Th>Kode</Th><Th>Nama</Th><Th>Tingkat</Th><Th>Pengampu</Th><Th>Aksi</Th></tr></thead>
            <tbody>
              {items.map((s) => (
                <tr key={s.id}>
                  <Td className="font-mono text-xs">{s.code}</Td>
                  <Td className="font-medium text-slate-900">{s.name}</Td>
                  <Td>{s.grade ?? "-"}</Td>
                  <Td>{s.teacherName ?? "-"}</Td>
                  <Td>
                    <div className="flex gap-3 items-center">
                      <Link href={`/admin/mata-pelajaran/${s.id}/edit`} className="text-green-700 hover:underline text-sm">Edit</Link>
                      <DeleteButton id={s.id} action={deleteSubject} />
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
