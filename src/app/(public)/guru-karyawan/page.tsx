import { prisma } from "@/lib/prisma";
import { PageHeader } from "@/components/PageHeader";

export const metadata = { title: "Guru & Karyawan" };

export default async function TeachersPage() {
  const [teachers, staff] = await Promise.all([
    prisma.teacher.findMany({ orderBy: { order: "asc" } }),
    prisma.staff.findMany({ orderBy: { order: "asc" } }),
  ]);

  return (
    <div>
      <PageHeader
        title="Guru & Karyawan"
        subtitle="Tenaga pendidik dan kependidikan kami"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Tenaga Pendidik (Guru)</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teachers.map((t) => (
              <PersonCard
                key={t.id}
                name={t.name}
                role={t.position}
                meta={t.subject ?? undefined}
                photo={t.photo ?? undefined}
                code={t.nip ?? undefined}
              />
            ))}
            {teachers.length === 0 && (
              <p className="text-slate-500">Belum ada data guru.</p>
            )}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Karyawan</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {staff.map((s) => (
              <PersonCard
                key={s.id}
                name={s.name}
                role={s.position}
                photo={s.photo ?? undefined}
                code={s.nip ?? undefined}
              />
            ))}
            {staff.length === 0 && (
              <p className="text-slate-500">Belum ada data karyawan.</p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

function PersonCard({
  name,
  role,
  meta,
  photo,
  code,
}: {
  name: string;
  role: string;
  meta?: string;
  photo?: string;
  code?: string;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-md transition">
      <div className="aspect-square bg-gradient-to-br from-green-100 to-green-200 grid place-items-center">
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo} alt={name} className="h-full w-full object-cover" />
        ) : (
          <div className="text-5xl font-bold text-green-700">
            {name.split(" ").slice(0, 2).map((s) => s[0]).join("")}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-slate-900 line-clamp-1">{name}</h3>
        <p className="text-sm text-green-700">{role}</p>
        {meta && <p className="text-sm text-slate-600 mt-1">{meta}</p>}
        {code && <p className="text-xs text-slate-400 mt-2">NIP: {code}</p>}
      </div>
    </div>
  );
}
