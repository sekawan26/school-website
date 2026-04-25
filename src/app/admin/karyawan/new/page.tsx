import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormActions } from "@/components/admin/Form";
import { createStaff } from "../actions";

export const metadata = { title: "Karyawan Baru" };

export default function NewStaffPage() {
  return (
    <div className="max-w-2xl">
      <AdminPageHeader title="Karyawan Baru" />
      <Card>
        <form action={createStaff} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="nip" label="NIP" />
            <FormField name="name" label="Nama Lengkap" required />
          </div>
          <FormField name="position" label="Jabatan" required />
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="email" label="Email" type="email" />
            <FormField name="phone" label="No. HP" />
          </div>
          <FormField name="photo" label="URL Foto (opsional)" />
          <FormTextarea name="bio" label="Bio (opsional)" rows={3} />
          <FormField name="order" label="Urutan" type="number" defaultValue={0} />
          <FormActions cancelHref="/admin/karyawan" />
        </form>
      </Card>
    </div>
  );
}
