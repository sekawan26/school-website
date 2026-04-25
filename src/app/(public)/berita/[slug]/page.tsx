import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const news = await prisma.news.findUnique({ where: { slug } });
  if (!news) return { title: "Berita tidak ditemukan" };
  return { title: news.title, description: news.excerpt };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const news = await prisma.news.findUnique({ where: { slug } });
  if (!news || !news.published) notFound();

  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/berita" className="text-sm text-green-700 hover:underline">
        ← Kembali ke Berita
      </Link>
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mt-4">
        {news.title}
      </h1>
      <div className="text-sm text-slate-500 mt-2">
        {formatDate(news.publishedAt)}
      </div>
      <div className="aspect-video bg-gradient-to-br from-green-600 to-green-800 rounded-xl my-8 grid place-items-center text-white text-5xl font-bold">
        {news.title.charAt(0)}
      </div>
      <p className="text-lg text-slate-700 font-medium">{news.excerpt}</p>
      <div className="mt-6 prose-content text-slate-700">{news.content}</div>
    </article>
  );
}
