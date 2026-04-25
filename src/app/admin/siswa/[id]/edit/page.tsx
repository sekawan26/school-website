import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormSelect, FormActions } from "@/components/admin/Form";
import { updateStudent } from "../../actions";

export const metadata = { title: "Edit Siswa" };

const GENDER = [
  { value: "L", label: "Laki-laki" },
  { value: "P", label: "Perempuan" },
];
const STATUS = [
  { value: "AKTIF", label: "Aktif" },
  { value: "LULUS", label: "Lulus" },
  { value: "PINDAH", label: "Pindah" },
  { value: "KELUAR", label: "Keluar" },
];

export default async function EditStudentPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = await prisma.student.findUnique({ where: { id } });
  if (!s) notFound();
  const action = updateStudent.bind(null, id);
  return (
    <div className="max-w-2xl">
      <AdminPageHeader title="Edit Siswa" />
      <Card>
        <form action={action} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="nis" label="NIS" required defaultValue={s.nis} />
            <FormField name="name" label="Nama Lengkap" required defaultValue={s.name} />
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <FormSelect name="gender" label="Jenis Kelamin" required options={GENDER} defaultValue={s.gender} />
            <FormField name="birthDate" label="Tanggal Lahir" type="date" defaultValue={s.birthDate ? s.birthDate.toISOString().slice(0, 10) : ""} />
            <FormField name="className" label="Kelas" required defaultValue={s.className} />
          </div>
          <FormTextarea name="address" label="Alamat" rows={2} defaultValue={s.address} />
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="parentName" label="Nama Orang Tua/Wali" defaultValue={s.parentName} />
            <FormField name="phone" label="No. HP" defaultValue={s.phone} />
          </div>
          <FormField name="photo" label="URL Foto (opsional)" defaultValue={s.photo} />
          <FormSelect name="status" label="Status" options={STATUS} defaultValue={s.status} />
          <FormActions cancelHref="/admin/siswa" />
        </form>
      </Card>
    </div>
  );
}
