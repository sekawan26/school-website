"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const schema = z.object({
  title: z.string().min(2),
  imageUrl: z.string().url(),
  caption: z.string().optional(),
});

async function ensureAuth() {
  if (!(await getSession())) throw new Error("Unauthorized");
}

export async function createGallery(formData: FormData) {
  await ensureAuth();
  const d = schema.parse(Object.fromEntries(formData.entries()));
  await prisma.galleryItem.create({
    data: { title: d.title, imageUrl: d.imageUrl, caption: d.caption || null },
  });
  revalidatePath("/admin/galeri");
  revalidatePath("/galeri");
  redirect("/admin/galeri");
}

export async function updateGallery(id: string, formData: FormData) {
  await ensureAuth();
  const d = schema.parse(Object.fromEntries(formData.entries()));
  await prisma.galleryItem.update({
    where: { id },
    data: { title: d.title, imageUrl: d.imageUrl, caption: d.caption || null },
  });
  revalidatePath("/admin/galeri");
  revalidatePath("/galeri");
  redirect("/admin/galeri");
}

export async function deleteGallery(formData: FormData) {
  await ensureAuth();
  await prisma.galleryItem.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/admin/galeri");
  revalidatePath("/galeri");
}
