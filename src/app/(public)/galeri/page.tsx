import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/PageHeader";

export const metadata = { title: "Galeri" };

export default async function GalleryPage() {
  const items = await prisma.galleryItem.findMany({
    orderBy: { createdAt: "desc" },
  });
  return (
    <div>
      <PageHeader title="Galeri" subtitle="Dokumentasi kegiatan madrasah" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {items.length === 0 ? (
          <p className="text-slate-500">Belum ada foto.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((g) => (
              <figure
                key={g.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden group"
              >
                <div className="aspect-video bg-slate-100 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={g.imageUrl}
                    alt={g.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition"
                  />
                </div>
                <figcaption className="p-4">
                  <h3 className="font-semibold text-slate-900">{g.title}</h3>
                  {g.caption && (
                    <p className="text-sm text-slate-600 mt-1">{g.caption}</p>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
