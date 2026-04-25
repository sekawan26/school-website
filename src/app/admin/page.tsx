import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatDateTime } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

export default async function AdminDashboard() {
  const [
    newsCount,
    teacherCount,
    staffCount,
    studentCount,
    programCount,
    subjectCount,
    galleryCount,
    messageCount,
    unreadMessages,
    pendingAdmissions,
    totalAdmissions,
    recentMessages,
    recentAdmissions,
  ] = await Promise.all([
    prisma.news.count(),
    prisma.teacher.count(),
    prisma.staff.count(),
    prisma.student.count(),
    prisma.program.count(),
    prisma.subject.count(),
    prisma.galleryItem.count(),
    prisma.message.count(),
    prisma.message.count({ where: { read: false } }),
    prisma.admission.count({ where: { status: "MENUNGGU" } }),
    prisma.admission.count(),
    prisma.message.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.admission.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-600">Ringkasan sistem informasi madrasah</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <StatCard label="Berita" value={newsCount} href="/admin/berita" color="green" />
        <StatCard label="Guru" value={teacherCount} href="/admin/guru" color="blue" />
        <StatCard label="Karyawan" value={staffCount} href="/admin/karyawan" color="purple" />
        <StatCard label="Siswa" value={studentCount} href="/admin/siswa" color="amber" />
        <StatCard label="Program" value={programCount} href="/admin/program" color="green" />
        <StatCard label="Mata Pelajaran" value={subjectCount} href="/admin/mata-pelajaran" color="blue" />
        <StatCard label="Galeri" value={galleryCount} href="/admin/galeri" color="purple" />
        <StatCard label="Total Pesan" value={messageCount} href="/admin/pesan" color="amber" badge={unreadMessages > 0 ? `${unreadMessages} baru` : undefined} />
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        <StatCard label="PPDB Pending" value={pendingAdmissions} href="/admin/ppdb" color="red" />
        <StatCard label="Total Pendaftar" value={totalAdmissions} href="/admin/ppdb" color="green" />
        <StatCard label="Pesan Belum Dibaca" value={unreadMessages} href="/admin/pesan" color="amber" />
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Panel title="Pesan Terbaru" link="/admin/pesan">
          {recentMessages.length === 0 ? (
            <p className="text-sm text-slate-500">Belum ada pesan.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentMessages.map((m) => (
                <li key={m.id} className="py-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-medium text-slate-900 text-sm truncate">{m.name}</div>
                    {!m.read && <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">Baru</span>}
                  </div>
                  <div className="text-sm text-slate-600 truncate">{m.subject}</div>
                  <div className="text-xs text-slate-400 mt-1">{formatDateTime(m.createdAt)}</div>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel title="Pendaftar PPDB Terbaru" link="/admin/ppdb">
          {recentAdmissions.length === 0 ? (
            <p className="text-sm text-slate-500">Belum ada pendaftar.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentAdmissions.map((a) => (
                <li key={a.id} className="py-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="font-medium text-slate-900 text-sm">{a.fullName}</div>
                    <StatusBadge status={a.status} />
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {a.registrationNo} · {a.programChoice}
                  </div>
                  <div className="text-xs text-slate-400">{formatDateTime(a.createdAt)}</div>
                </li>
              ))}
            </ul>
          )}
        </Panel>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  href,
  color,
  badge,
}: {
  label: string;
  value: number;
  href: string;
  color: "green" | "blue" | "purple" | "amber" | "red";
  badge?: string;
}) {
  const colors: Record<string, string> = {
    green: "from-green-600 to-green-700",
    blue: "from-blue-600 to-blue-700",
    purple: "from-purple-600 to-purple-700",
    amber: "from-amber-500 to-amber-600",
    red: "from-red-600 to-red-700",
  };
  return (
    <Link
      href={href}
      className={`block bg-gradient-to-br ${colors[color]} text-white rounded-xl p-5 hover:scale-[1.02] transition shadow-sm`}
    >
      <div className="text-xs uppercase tracking-wide opacity-90">{label}</div>
      <div className="text-3xl font-bold mt-1">{value}</div>
      {badge && (
        <div className="mt-2 inline-block bg-white/20 text-xs px-2 py-0.5 rounded">
          {badge}
        </div>
      )}
    </Link>
  );
}

function Panel({
  title,
  link,
  children,
}: {
  title: string;
  link?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
        <h3 className="font-semibold text-slate-900">{title}</h3>
        {link && (
          <Link href={link} className="text-sm text-green-700 hover:underline">
            Lihat semua →
          </Link>
        )}
      </div>
      {children}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    MENUNGGU: "bg-yellow-100 text-yellow-800",
    DITERIMA: "bg-green-100 text-green-800",
    DITOLAK: "bg-red-100 text-red-800",
  };
  return (
    <span className={`text-xs px-2 py-0.5 rounded ${styles[status] ?? "bg-slate-100 text-slate-700"}`}>
      {status}
    </span>
  );
}
