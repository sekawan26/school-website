"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const schema = z.object({
  nip: z.string().optional(),
  name: z.string().min(2),
  position: z.string().min(2),
  photo: z.string().optional(),
  bio: z.string().optional(),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().optional(),
  order: z.coerce.number().int().default(0),
});

async function ensureAuth() {
  if (!(await getSession())) throw new Error("Unauthorized");
}

export async function createStaff(formData: FormData) {
  await ensureAuth();
  const d = schema.parse(Object.fromEntries(formData.entries()));
  await prisma.staff.create({
    data: {
      nip: d.nip || null,
      name: d.name,
      position: d.position,
      photo: d.photo || null,
      bio: d.bio || null,
      email: d.email || null,
      phone: d.phone || null,
      order: d.order,
    },
  });
  revalidatePath("/admin/karyawan");
  revalidatePath("/guru-karyawan");
  redirect("/admin/karyawan");
}

export async function updateStaff(id: string, formData: FormData) {
  await ensureAuth();
  const d = schema.parse(Object.fromEntries(formData.entries()));
  await prisma.staff.update({
    where: { id },
    data: {
      nip: d.nip || null,
      name: d.name,
      position: d.position,
      photo: d.photo || null,
      bio: d.bio || null,
      email: d.email || null,
      phone: d.phone || null,
      order: d.order,
    },
  });
  revalidatePath("/admin/karyawan");
  revalidatePath("/guru-karyawan");
  redirect("/admin/karyawan");
}

export async function deleteStaff(formData: FormData) {
  await ensureAuth();
  await prisma.staff.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/admin/karyawan");
  revalidatePath("/guru-karyawan");
}
