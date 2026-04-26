"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { slugify } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2),
  description: z.string().min(10),
  icon: z.string().optional(),
  order: z.coerce.number().int().min(0).default(0),
});

async function ensureAuth() {
  if (!(await getSession())) throw new Error("Unauthorized");
}

export async function createProgram(formData: FormData) {
  await ensureAuth();
  const data = schema.parse(Object.fromEntries(formData.entries()));
  const baseSlug = slugify(data.name);
  let slug = baseSlug;
  let i = 1;
  while (await prisma.program.findUnique({ where: { slug } })) slug = `${baseSlug}-${i++}`;
  await prisma.program.create({
    data: { name: data.name, description: data.description, icon: data.icon || null, order: data.order, slug },
  });
  revalidatePath("/admin/program");
  revalidatePath("/program");
  redirect("/admin/program");
}

export async function updateProgram(id: string, formData: FormData) {
  await ensureAuth();
  const data = schema.parse(Object.fromEntries(formData.entries()));
  await prisma.program.update({
    where: { id },
    data: { name: data.name, description: data.description, icon: data.icon || null, order: data.order },
  });
  revalidatePath("/admin/program");
  revalidatePath("/program");
  redirect("/admin/program");
}

export async function deleteProgram(formData: FormData) {
  await ensureAuth();
  await prisma.program.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/admin/program");
  revalidatePath("/program");
}
