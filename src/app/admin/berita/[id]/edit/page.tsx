import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormCheckbox, FormActions } from "@/components/admin/Form";
import { updateNews } from "../../actions";

export const metadata = { title: "Edit Berita" };

export default async function EditNewsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = await prisma.news.findUnique({ where: { id } });
  if (!item) notFound();

  const action = updateNews.bind(null, id);

  return (
    <div className="max-w-3xl">
      <AdminPageHeader title="Edit Berita" />
      <Card>
        <form action={action} className="space-y-4">
          <FormField name="title" label="Judul" required defaultValue={item.title} />
          <FormTextarea name="excerpt" label="Ringkasan" required rows={2} defaultValue={item.excerpt} />
          <FormTextarea name="content" label="Isi Berita" required rows={10} defaultValue={item.content} />
          <FormField name="coverImage" label="URL Gambar Cover (opsional)" defaultValue={item.coverImage} />
          <FormCheckbox name="published" label="Terbitkan" defaultChecked={item.published} />
          <FormActions cancelHref="/admin/berita" />
        </form>
      </Card>
    </div>
  );
}
