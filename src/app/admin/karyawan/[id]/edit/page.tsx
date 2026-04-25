import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormActions } from "@/components/admin/Form";
import { updateStaff } from "../../actions";

export const metadata = { title: "Edit Karyawan" };

export default async function EditStaffPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = await prisma.staff.findUnique({ where: { id } });
  if (!s) notFound();
  const action = updateStaff.bind(null, id);
  return (
    <div className="max-w-2xl">
      <AdminPageHeader title="Edit Karyawan" />
      <Card>
        <form action={action} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="nip" label="NIP" defaultValue={s.nip} />
            <FormField name="name" label="Nama Lengkap" required defaultValue={s.name} />
          </div>
          <FormField name="position" label="Jabatan" required defaultValue={s.position} />
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="email" label="Email" type="email" defaultValue={s.email} />
            <FormField name="phone" label="No. HP" defaultValue={s.phone} />
          </div>
          <FormField name="photo" label="URL Foto (opsional)" defaultValue={s.photo} />
          <FormTextarea name="bio" label="Bio (opsional)" rows={3} defaultValue={s.bio} />
          <FormField name="order" label="Urutan" type="number" defaultValue={s.order} />
          <FormActions cancelHref="/admin/karyawan" />
        </form>
      </Card>
    </div>
  );
}
