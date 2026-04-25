import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormActions } from "@/components/admin/Form";
import { createGallery } from "../actions";

export const metadata = { title: "Foto Baru" };

export default function NewGalleryPage() {
  return (
    <div className="max-w-2xl">
      <AdminPageHeader title="Foto Galeri Baru" />
      <Card>
        <form action={createGallery} className="space-y-4">
          <FormField name="title" label="Judul" required />
          <FormField name="imageUrl" label="URL Gambar" required type="url" placeholder="https://..." />
          <FormTextarea name="caption" label="Keterangan (opsional)" rows={3} />
          <FormActions cancelHref="/admin/galeri" />
        </form>
      </Card>
    </div>
  );
}
