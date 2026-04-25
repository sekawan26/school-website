import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card, Table, Th, Td, EmptyState } from "@/components/admin/UI";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { formatDate } from "@/lib/utils";
import { deleteNews } from "./actions";

export const metadata = { title: "Kelola Berita" };

export default async function AdminBeritaPage() {
  const items = await prisma.news.findMany({ orderBy: { publishedAt: "desc" } });
  return (
    <div>
      <AdminPageHeader
        title="Kelola Berita"
        action={{ href: "/admin/berita/new", label: "Berita Baru" }}
      />
      <Card>
        {items.length === 0 ? (
          <EmptyState message="Belum ada berita." />
        ) : (
          <Table>
            <thead>
              <tr>
                <Th>Judul</Th>
                <Th>Status</Th>
                <Th>Tanggal</Th>
                <Th>Aksi</Th>
              </tr>
            </thead>
            <tbody>
              {items.map((n) => (
                <tr key={n.id}>
                  <Td>
                    <div className="font-medium text-slate-900">{n.title}</div>
                    <div className="text-xs text-slate-500 line-clamp-1">{n.excerpt}</div>
                  </Td>
                  <Td>
                    <span className={`text-xs px-2 py-0.5 rounded ${n.published ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-700"}`}>
                      {n.published ? "Terbit" : "Draft"}
                    </span>
                  </Td>
                  <Td>{formatDate(n.publishedAt)}</Td>
                  <Td>
                    <div className="flex items-center gap-3">
                      <Link href={`/admin/berita/${n.id}/edit`} className="text-green-700 hover:underline text-sm">Edit</Link>
                      <DeleteButton id={n.id} action={deleteNews} />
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
