import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormActions } from "@/components/admin/Form";
import { updateSubject } from "../../actions";

export const metadata = { title: "Edit Mapel" };

export default async function EditSubjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = await prisma.subject.findUnique({ where: { id } });
  if (!s) notFound();
  const action = updateSubject.bind(null, id);
  return (
    <div className="max-w-2xl">
      <AdminPageHeader title="Edit Mata Pelajaran" />
      <Card>
        <form action={action} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="code" label="Kode" required defaultValue={s.code} />
            <FormField name="name" label="Nama Mata Pelajaran" required defaultValue={s.name} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="grade" label="Tingkat" defaultValue={s.grade} />
            <FormField name="teacherName" label="Guru Pengampu" defaultValue={s.teacherName} />
          </div>
          <FormTextarea name="description" label="Deskripsi (opsional)" rows={3} defaultValue={s.description} />
          <FormActions cancelHref="/admin/mata-pelajaran" />
        </form>
      </Card>
    </div>
  );
}
