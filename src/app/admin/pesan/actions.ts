"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

async function ensureAuth() {
  if (!(await getSession())) throw new Error("Unauthorized");
}

export async function toggleMessageRead(formData: FormData) {
  await ensureAuth();
  const id = String(formData.get("id"));
  const m = await prisma.message.findUnique({ where: { id } });
  if (!m) return;
  await prisma.message.update({ where: { id }, data: { read: !m.read } });
  revalidatePath("/admin/pesan");
  revalidatePath("/admin");
}

export async function deleteMessage(formData: FormData) {
  await ensureAuth();
  await prisma.message.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/admin/pesan");
  revalidatePath("/admin");
}
