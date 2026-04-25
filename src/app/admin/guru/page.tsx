import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card, Table, Th, Td, EmptyState } from "@/components/admin/UI";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteTeacher } from "./actions";

export const metadata = { title: "Kelola Guru" };

export default async function AdminTeachersPage() {
  const items = await prisma.teacher.findMany({ orderBy: { order: "asc" } });
  return (
    <div>
      <AdminPageHeader title="Kelola Guru" action={{ href: "/admin/guru/new", label: "Guru Baru" }} />
      <Card>
        {items.length === 0 ? <EmptyState message="Belum ada data guru." /> : (
          <Table>
            <thead>
              <tr>
                <Th>NIP</Th><Th>Nama</Th><Th>Jabatan</Th><Th>Mapel</Th><Th>Aksi</Th>
              </tr>
            </thead>
            <tbody>
              {items.map((t) => (
                <tr key={t.id}>
                  <Td>{t.nip ?? "-"}</Td>
                  <Td className="font-medium text-slate-900">{t.name}</Td>
                  <Td>{t.position}</Td>
                  <Td>{t.subject ?? "-"}</Td>
                  <Td>
                    <div className="flex gap-3 items-center">
                      <Link href={`/admin/guru/${t.id}/edit`} className="text-green-700 hover:underline text-sm">Edit</Link>
                      <DeleteButton id={t.id} action={deleteTeacher} />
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
