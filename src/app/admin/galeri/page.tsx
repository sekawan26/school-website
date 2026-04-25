import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card, EmptyState } from "@/components/admin/UI";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteGallery } from "./actions";

export const metadata = { title: "Kelola Galeri" };

export default async function AdminGalleryPage() {
  const items = await prisma.galleryItem.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div>
      <AdminPageHeader title="Kelola Galeri" action={{ href: "/admin/galeri/new", label: "Foto Baru" }} />
      {items.length === 0 ? (
        <Card><EmptyState message="Belum ada foto." /></Card>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((g) => (
            <div key={g.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="aspect-video bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.imageUrl} alt={g.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-900 line-clamp-1">{g.title}</h3>
                {g.caption && <p className="text-sm text-slate-600 mt-1 line-clamp-2">{g.caption}</p>}
                <div className="flex justify-end items-center gap-3 mt-3 pt-3 border-t border-slate-100">
                  <Link href={`/admin/galeri/${g.id}/edit`} className="text-green-700 hover:underline text-sm">Edit</Link>
                  <DeleteButton id={g.id} action={deleteGallery} />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
