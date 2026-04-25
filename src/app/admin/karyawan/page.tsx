import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card, Table, Th, Td, EmptyState } from "@/components/admin/UI";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteStaff } from "./actions";

export const metadata = { title: "Kelola Karyawan" };

export default async function AdminStaffPage() {
  const items = await prisma.staff.findMany({ orderBy: { order: "asc" } });
  return (
    <div>
      <AdminPageHeader title="Kelola Karyawan" action={{ href: "/admin/karyawan/new", label: "Karyawan Baru" }} />
      <Card>
        {items.length === 0 ? <EmptyState message="Belum ada data karyawan." /> : (
          <Table>
            <thead><tr><Th>NIP</Th><Th>Nama</Th><Th>Jabatan</Th><Th>Aksi</Th></tr></thead>
            <tbody>
              {items.map((s) => (
                <tr key={s.id}>
                  <Td>{s.nip ?? "-"}</Td>
                  <Td className="font-medium text-slate-900">{s.name}</Td>
                  <Td>{s.position}</Td>
                  <Td>
                    <div className="flex gap-3 items-center">
                      <Link href={`/admin/karyawan/${s.id}/edit`} className="text-green-700 hover:underline text-sm">Edit</Link>
                      <DeleteButton id={s.id} action={deleteStaff} />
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
