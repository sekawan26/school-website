import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormActions } from "@/components/admin/Form";
import { updateTeacher } from "../../actions";

export const metadata = { title: "Edit Guru" };

export default async function EditTeacherPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const t = await prisma.teacher.findUnique({ where: { id } });
  if (!t) notFound();
  const action = updateTeacher.bind(null, id);
  return (
    <div className="max-w-2xl">
      <AdminPageHeader title="Edit Guru" />
      <Card>
        <form action={action} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="nip" label="NIP" defaultValue={t.nip} />
            <FormField name="name" label="Nama Lengkap" required defaultValue={t.name} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="position" label="Jabatan" required defaultValue={t.position} />
            <FormField name="subject" label="Mata Pelajaran" defaultValue={t.subject} />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="email" label="Email" type="email" defaultValue={t.email} />
            <FormField name="phone" label="No. HP" defaultValue={t.phone} />
          </div>
          <FormField name="photo" label="URL Foto (opsional)" defaultValue={t.photo} />
          <FormTextarea name="bio" label="Bio (opsional)" rows={3} defaultValue={t.bio} />
          <FormField name="order" label="Urutan" type="number" defaultValue={t.order} />
          <FormActions cancelHref="/admin/guru" />
        </form>
      </Card>
    </div>
  );
}
