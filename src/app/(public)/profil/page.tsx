import { getSchoolProfile } from "@/lib/school";
import { PageHeader } from "@/components/PageHeader";

export const metadata = { title: "Profil Sekolah" };

export default async function ProfilePage() {
  const p = await getSchoolProfile();
  return (
    <div>
      <PageHeader title="Profil Sekolah" subtitle={p.name} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card title="Sejarah Singkat">
            <p className="prose-content text-slate-700">{p.history}</p>
          </Card>
          <Card title="Visi">
            <p className="text-slate-700 italic text-lg">&ldquo;{p.vision}&rdquo;</p>
          </Card>
          <Card title="Misi">
            <p className="prose-content text-slate-700">{p.mission}</p>
          </Card>
        </div>
        <aside className="space-y-6">
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h3 className="font-semibold text-green-900 mb-3">Informasi Kontak</h3>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-slate-500">Alamat</dt>
                <dd className="text-slate-800 font-medium">{p.address}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Telepon</dt>
                <dd className="text-slate-800 font-medium">{p.phone}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Email</dt>
                <dd className="text-slate-800 font-medium">{p.email}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6">
      <h2 className="text-xl font-bold text-slate-900 mb-4 pb-3 border-b border-slate-100">
        {title}
      </h2>
      {children}
    </div>
  );
}
