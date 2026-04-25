import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormActions } from "@/components/admin/Form";
import { createSubject } from "../actions";

export const metadata = { title: "Mapel Baru" };

export default function NewSubjectPage() {
  return (
    <div className="max-w-2xl">
      <AdminPageHeader title="Mata Pelajaran Baru" />
      <Card>
        <form action={createSubject} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="code" label="Kode" required placeholder="MAT" />
            <FormField name="name" label="Nama Mata Pelajaran" required />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="grade" label="Tingkat" placeholder="VII-IX" />
            <FormField name="teacherName" label="Guru Pengampu" />
          </div>
          <FormTextarea name="description" label="Deskripsi (opsional)" rows={3} />
          <FormActions cancelHref="/admin/mata-pelajaran" />
        </form>
      </Card>
    </div>
  );
}
