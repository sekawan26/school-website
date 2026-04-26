import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormCheckbox, FormActions } from "@/components/admin/Form";
import { createNews } from "../actions";

export const metadata = { title: "Berita Baru" };

export default function NewNewsPage() {
  return (
    <div className="max-w-3xl">
      <AdminPageHeader title="Berita Baru" />
      <Card>
        <form action={createNews} className="space-y-4">
          <FormField name="title" label="Judul" required />
          <FormTextarea name="excerpt" label="Ringkasan" required rows={2} />
          <FormTextarea name="content" label="Isi Berita" required rows={10} />
          <FormField name="coverImage" label="URL Gambar Cover (opsional)" placeholder="https://..." />
          <FormCheckbox name="published" label="Terbitkan" defaultChecked />
          <FormActions cancelHref="/admin/berita" />
        </form>
      </Card>
    </div>
  );
}
