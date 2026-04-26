import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormActions } from "@/components/admin/Form";
import { updateGallery } from "../../actions";

export const metadata = { title: "Edit Foto" };

export default async function EditGalleryPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const g = await prisma.galleryItem.findUnique({ where: { id } });
  if (!g) notFound();
  const action = updateGallery.bind(null, id);
  return (
    <div className="max-w-2xl">
      <AdminPageHeader title="Edit Foto Galeri" />
      <Card>
        <form action={action} className="space-y-4">
          <FormField name="title" label="Judul" required defaultValue={g.title} />
          <FormField name="imageUrl" label="URL Gambar" required type="url" defaultValue={g.imageUrl} />
          <FormTextarea name="caption" label="Keterangan (opsional)" rows={3} defaultValue={g.caption} />
          <FormActions cancelHref="/admin/galeri" />
        </form>
      </Card>
    </div>
  );
}
