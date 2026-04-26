import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormSelect, FormActions } from "@/components/admin/Form";
import { createStudent } from "../actions";

export const metadata = { title: "Siswa Baru" };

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

export default function NewStudentPage() {
  return (
    <div className="max-w-2xl">
      <AdminPageHeader title="Siswa Baru" />
      <Card>
        <form action={createStudent} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="nis" label="NIS" required />
            <FormField name="name" label="Nama Lengkap" required />
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <FormSelect name="gender" label="Jenis Kelamin" required options={GENDER} />
            <FormField name="birthDate" label="Tanggal Lahir" type="date" />
            <FormField name="className" label="Kelas" required placeholder="VII-A" />
          </div>
          <FormTextarea name="address" label="Alamat" rows={2} />
          <div className="grid sm:grid-cols-2 gap-4">
            <FormField name="parentName" label="Nama Orang Tua/Wali" />
            <FormField name="phone" label="No. HP" />
          </div>
          <FormField name="photo" label="URL Foto (opsional)" />
          <FormSelect name="status" label="Status" options={STATUS} defaultValue="AKTIF" />
          <FormActions cancelHref="/admin/siswa" />
        </form>
      </Card>
    </div>
  );
}
