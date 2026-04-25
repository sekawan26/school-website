import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/PageHeader";

export const metadata = { title: "Program Unggulan" };

export default async function ProgramPage() {
  const programs = await prisma.program.findMany({ orderBy: { order: "asc" } });
  return (
    <div>
      <PageHeader
        title="Program Unggulan"
        subtitle="Program yang membentuk siswa secara akademik dan spiritual"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-2 gap-6">
        {programs.length === 0 && (
          <p className="text-slate-500">Belum ada program.</p>
        )}
        {programs.map((p) => (
          <article
            key={p.id}
            className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition"
          >
            <div className="flex items-start gap-4">
              <div className="h-14 w-14 rounded-lg bg-green-100 text-green-700 grid place-items-center font-bold text-2xl flex-shrink-0">
                {p.name.charAt(0)}
              </div>
              <div>
                <h2 className="text-xl font-bold text-slate-900">{p.name}</h2>
                <p className="text-slate-600 mt-2">{p.description}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
