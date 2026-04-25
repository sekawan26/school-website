import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getSchoolProfile } from "@/lib/school";
import { formatDate } from "@/lib/utils";

export default async function HomePage() {
  const [profile, programs, news, teacherCount, studentCount, subjectCount] =
    await Promise.all([
      getSchoolProfile(),
      prisma.program.findMany({ orderBy: { order: "asc" } }),
      prisma.news.findMany({
        where: { published: true },
        orderBy: { publishedAt: "desc" },
        take: 3,
      }),
      prisma.teacher.count(),
      prisma.student.count(),
      prisma.subject.count(),
    ]);

  return (
    <div>
      <section className="relative bg-gradient-to-br from-green-700 via-green-800 to-green-900 text-white">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%3E%3Cpath%20fill%3D%22%23ffffff%22%20d%3D%22M0%200h1v1H0zM10%2010h1v1h-1zM20%2020h1v1h-1zM30%2030h1v1h-1z%22/%3E%3C/svg%3E')]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-block bg-yellow-500 text-yellow-950 text-xs font-bold px-3 py-1 rounded-full mb-4">
              Madrasah Unggul Berbasis Islam
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              {profile.name}
            </h1>
            <p className="text-xl md:text-2xl text-green-100 mt-4">
              {profile.tagline}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/ppdb"
                className="inline-flex items-center px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-yellow-950 font-semibold rounded-md transition"
              >
                Daftar PPDB Sekarang
              </Link>
              <Link
                href="/profil"
                className="inline-flex items-center px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold rounded-md transition"
              >
                Tentang Madrasah
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="-mt-12 relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white rounded-xl shadow-lg p-6 border border-slate-100">
          <Stat label="Siswa Aktif" value={studentCount} />
          <Stat label="Guru" value={teacherCount} />
          <Stat label="Mata Pelajaran" value={subjectCount} />
          <Stat label="Program Unggulan" value={programs.length} />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          title="Program Unggulan"
          subtitle="Madrasah kami menawarkan program-program yang membentuk siswa secara holistik"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {programs.map((p) => (
            <div
              key={p.id}
              className="border border-slate-200 rounded-xl p-6 hover:border-green-600 hover:shadow-md transition"
            >
              <div className="h-12 w-12 rounded-lg bg-green-100 text-green-700 grid place-items-center font-bold text-lg mb-4">
                {p.name.charAt(0)}
              </div>
              <h3 className="font-semibold text-lg text-slate-900">{p.name}</h3>
              <p className="text-sm text-slate-600 mt-2 line-clamp-3">
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <SectionHeading
              title="Berita Terbaru"
              subtitle="Informasi dan kegiatan terkini di lingkungan madrasah"
              align="left"
            />
            <Link
              href="/berita"
              className="text-green-700 font-semibold hover:underline hidden sm:inline"
            >
              Lihat semua →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {news.length === 0 && (
              <p className="text-slate-500">Belum ada berita.</p>
            )}
            {news.map((n) => (
              <Link
                key={n.id}
                href={`/berita/${n.slug}`}
                className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-md transition"
              >
                <div className="aspect-video bg-gradient-to-br from-green-600 to-green-800 grid place-items-center text-white text-2xl font-bold">
                  {n.title.charAt(0)}
                </div>
                <div className="p-5">
                  <div className="text-xs text-slate-500">
                    {formatDate(n.publishedAt)}
                  </div>
                  <h3 className="font-semibold text-slate-900 mt-2 group-hover:text-green-700 line-clamp-2">
                    {n.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 line-clamp-2">
                    {n.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-green-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold">Pendaftaran Siswa Baru Dibuka</h2>
            <p className="text-green-100 mt-3">
              Bergabunglah dengan keluarga besar {profile.name}. Daftarkan
              putra-putri Anda secara online dengan mudah dan cepat.
            </p>
          </div>
          <div className="md:text-right">
            <Link
              href="/ppdb"
              className="inline-flex items-center px-8 py-4 bg-yellow-500 hover:bg-yellow-600 text-yellow-950 font-bold rounded-md transition"
            >
              Daftar PPDB Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-green-700">{value}</div>
      <div className="text-sm text-slate-600 mt-1">{label}</div>
    </div>
  );
}

function SectionHeading({
  title,
  subtitle,
  align = "center",
}: {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
}) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <h2 className="text-3xl font-bold text-slate-900">{title}</h2>
      {subtitle && (
        <p className="text-slate-600 mt-2 max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}
