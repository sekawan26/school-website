"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const schema = z.object({
  nis: z.string().min(1),
  name: z.string().min(2),
  gender: z.enum(["L", "P"]),
  birthDate: z.string().optional(),
  className: z.string().min(1),
  address: z.string().optional(),
  parentName: z.string().optional(),
  phone: z.string().optional(),
  photo: z.string().optional(),
  status: z.enum(["AKTIF", "LULUS", "PINDAH", "KELUAR"]).default("AKTIF"),
});

async function ensureAuth() {
  if (!(await getSession())) throw new Error("Unauthorized");
}

export async function createStudent(formData: FormData) {
  await ensureAuth();
  const d = schema.parse(Object.fromEntries(formData.entries()));
  await prisma.student.create({
    data: {
      nis: d.nis,
      name: d.name,
      gender: d.gender,
      birthDate: d.birthDate ? new Date(d.birthDate) : null,
      className: d.className,
      address: d.address || null,
      parentName: d.parentName || null,
      phone: d.phone || null,
      photo: d.photo || null,
      status: d.status,
    },
  });
  revalidatePath("/admin/siswa");
  redirect("/admin/siswa");
}

export async function updateStudent(id: string, formData: FormData) {
  await ensureAuth();
  const d = schema.parse(Object.fromEntries(formData.entries()));
  await prisma.student.update({
    where: { id },
    data: {
      nis: d.nis,
      name: d.name,
      gender: d.gender,
      birthDate: d.birthDate ? new Date(d.birthDate) : null,
      className: d.className,
      address: d.address || null,
      parentName: d.parentName || null,
      phone: d.phone || null,
      photo: d.photo || null,
      status: d.status,
    },
  });
  revalidatePath("/admin/siswa");
  redirect("/admin/siswa");
}

export async function deleteStudent(formData: FormData) {
  await ensureAuth();
  await prisma.student.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/admin/siswa");
}
