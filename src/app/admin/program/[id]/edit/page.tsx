import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminPageHeader, Card } from "@/components/admin/UI";
import { FormField, FormTextarea, FormActions } from "@/components/admin/Form";
import { updateProgram } from "../../actions";

export const metadata = { title: "Edit Program" };

export default async function EditProgramPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await prisma.program.findUnique({ where: { id } });
  if (!item) notFound();
  const action = updateProgram.bind(null, id);
  return (
    <div className="max-w-2xl">
      <AdminPageHeader title="Edit Program" />
      <Card>
        <form action={action} className="space-y-4">
          <FormField name="name" label="Nama Program" required defaultValue={item.name} />
          <FormTextarea name="description" label="Deskripsi" required rows={5} defaultValue={item.description} />
          <FormField name="icon" label="Ikon (opsional)" defaultValue={item.icon} />
          <FormField name="order" label="Urutan" type="number" defaultValue={item.order} />
          <FormActions cancelHref="/admin/program" />
        </form>
      </Card>
    </div>
  );
}
