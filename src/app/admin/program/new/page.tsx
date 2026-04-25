import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormActions } from "@/components/admin/Form";
import { createProgram } from "../actions";

export const metadata = { title: "Program Baru" };

export default function NewProgramPage() {
  return (
    <div className="max-w-2xl">
      <AdminPageHeader title="Program Baru" />
      <Card>
        <form action={createProgram} className="space-y-4">
          <FormField name="name" label="Nama Program" required />
          <FormTextarea name="description" label="Deskripsi" required rows={5} />
          <FormField name="icon" label="Ikon (opsional)" />
          <FormField name="order" label="Urutan" type="number" defaultValue={0} />
          <FormActions cancelHref="/admin/program" />
        </form>
      </Card>
    </div>
  );
}
