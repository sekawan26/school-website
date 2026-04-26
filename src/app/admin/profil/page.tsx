import { getSchoolProfile } from "@/lib/school";
import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormActions } from "@/components/admin/Form";
import { updateProfile } from "./actions";

export const metadata = { title: "Profil Sekolah" };

export default async function AdminProfilePage() {
  const p = await getSchoolProfile();
  return (
    <div className="max-w-3xl">
      <AdminPageHeader title="Profil Sekolah" subtitle="Atur informasi yang ditampilkan di seluruh website" />
      <Card>
        <form action={updateProfile} className="space-y-4">
          <FormField name="name" label="Nama Sekolah" required defaultValue={p.name} />
          <FormField name="tagline" label="Tagline" required defaultValue={p.tagline} />
          <FormTextarea name="vision" label="Visi" required rows={3} defaultValue={p.vision} />
          <FormTextarea name="mission" label="Misi" required rows={5} defaultValue={p.mission} />
          <FormTextarea name="history" label="Sejarah Singkat" required rows={6} defaultValue={p.history} />
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="phone" label="Telepon" required defaultValue={p.phone} />
            <FormField name="email" label="Email" type="email" required defaultValue={p.email} />
          </div>
          <FormTextarea name="address" label="Alamat" required rows={2} defaultValue={p.address} />
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="logoUrl" label="URL Logo (opsional)" defaultValue={p.logoUrl} />
            <FormField name="heroImage" label="URL Gambar Hero (opsional)" defaultValue={p.heroImage} />
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <FormField name="facebookUrl" label="Facebook URL" defaultValue={p.facebookUrl} />
            <FormField name="instagramUrl" label="Instagram URL" defaultValue={p.instagramUrl} />
            <FormField name="youtubeUrl" label="YouTube URL" defaultValue={p.youtubeUrl} />
          </div>
          <FormActions cancelHref="/admin" submitLabel="Simpan Perubahan" />
        </form>
      </Card>
    </div>
  );
}
