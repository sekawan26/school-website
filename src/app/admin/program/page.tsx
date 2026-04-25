import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card, Table, Th, Td, EmptyState } from "@/components/admin/UI";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteProgram } from "./actions";

export const metadata = { title: "Kelola Program" };

export default async function AdminProgramPage() {
  const items = await prisma.program.findMany({ orderBy: { order: "asc" } });
  return (
    <div>
      <AdminPageHeader
        title="Kelola Program"
        action={{ href: "/admin/program/new", label: "Program Baru" }}
      />
      <Card>
        {items.length === 0 ? <EmptyState message="Belum ada program." /> : (
          <Table>
            <thead>
              <tr>
                <Th>Urutan</Th>
                <Th>Nama Program</Th>
                <Th>Deskripsi</Th>
                <Th>Aksi</Th>
              </tr>
            </thead>
            <tbody>
              {items.map((p) => (
                <tr key={p.id}>
                  <Td>{p.order}</Td>
                  <Td className="font-medium text-slate-900">{p.name}</Td>
                  <Td><div className="text-slate-600 line-clamp-2 max-w-md">{p.description}</div></Td>
                  <Td>
                    <div className="flex gap-3 items-center">
                      <Link href={`/admin/program/${p.id}/edit`} className="text-green-700 hover:underline text-sm">Edit</Link>
                      <DeleteButton id={p.id} action={deleteProgram} />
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
