"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const schema = z.object({
  code: z.string().min(1),
  name: z.string().min(2),
  description: z.string().optional(),
  grade: z.string().optional(),
  teacherName: z.string().optional(),
});

async function ensureAuth() {
  if (!(await getSession())) throw new Error("Unauthorized");
}

export async function createSubject(formData: FormData) {
  await ensureAuth();
  const d = schema.parse(Object.fromEntries(formData.entries()));
  await prisma.subject.create({
    data: {
      code: d.code,
      name: d.name,
      description: d.description || null,
      grade: d.grade || null,
      teacherName: d.teacherName || null,
    },
  });
  revalidatePath("/admin/mata-pelajaran");
  redirect("/admin/mata-pelajaran");
}

export async function updateSubject(id: string, formData: FormData) {
  await ensureAuth();
  const d = schema.parse(Object.fromEntries(formData.entries()));
  await prisma.subject.update({
    where: { id },
    data: {
      code: d.code,
      name: d.name,
      description: d.description || null,
      grade: d.grade || null,
      teacherName: d.teacherName || null,
    },
  });
  revalidatePath("/admin/mata-pelajaran");
  redirect("/admin/mata-pelajaran");
}

export async function deleteSubject(formData: FormData) {
  await ensureAuth();
  await prisma.subject.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/admin/mata-pelajaran");
}
