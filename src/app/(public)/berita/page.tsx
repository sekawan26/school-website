import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/PageHeader";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Berita" };

export default async function NewsListPage() {
  const news = await prisma.news.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <div>
      <PageHeader title="Berita & Pengumuman" subtitle="Informasi terbaru dari madrasah" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {news.length === 0 ? (
          <p className="text-slate-500">Belum ada berita.</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((n) => (
              <Link
                key={n.id}
                href={`/berita/${n.slug}`}
                className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-md transition"
              >
                <div className="aspect-video bg-gradient-to-br from-green-600 to-green-800 grid place-items-center text-white text-3xl font-bold">
                  {n.title.charAt(0)}
                </div>
                <div className="p-5">
                  <div className="text-xs text-slate-500">{formatDate(n.publishedAt)}</div>
                  <h3 className="font-semibold text-slate-900 mt-2 group-hover:text-green-700 line-clamp-2">
                    {n.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-3">{n.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
