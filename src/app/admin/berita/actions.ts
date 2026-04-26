"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { slugify } from "@/lib/utils";

const schema = z.object({
  title: z.string().min(3),
  excerpt: z.string().min(10),
  content: z.string().min(10),
  coverImage: z.string().optional().or(z.literal("")),
  published: z.union([z.literal("on"), z.literal("")]).optional(),
});

async function ensureAuth() {
  const s = await getSession();
  if (!s) throw new Error("Unauthorized");
}

export async function createNews(formData: FormData) {
  await ensureAuth();
  const data = schema.parse(Object.fromEntries(formData.entries()));
  const baseSlug = slugify(data.title);
  let slug = baseSlug;
  let i = 1;
  while (await prisma.news.findUnique({ where: { slug } })) {
    slug = `${baseSlug}-${i++}`;
  }
  await prisma.news.create({
    data: {
      title: data.title,
      slug,
      excerpt: data.excerpt,
      content: data.content,
      coverImage: data.coverImage || null,
      published: data.published === "on",
      publishedAt: new Date(),
    },
  });
  revalidatePath("/admin/berita");
  revalidatePath("/berita");
  redirect("/admin/berita");
}

export async function updateNews(id: string, formData: FormData) {
  await ensureAuth();
  const data = schema.parse(Object.fromEntries(formData.entries()));
  await prisma.news.update({
    where: { id },
    data: {
      title: data.title,
      excerpt: data.excerpt,
      content: data.content,
      coverImage: data.coverImage || null,
      published: data.published === "on",
    },
  });
  revalidatePath("/admin/berita");
  revalidatePath("/berita");
  redirect("/admin/berita");
}

export async function deleteNews(formData: FormData) {
  await ensureAuth();
  const id = String(formData.get("id"));
  await prisma.news.delete({ where: { id } });
  revalidatePath("/admin/berita");
  revalidatePath("/berita");
}
