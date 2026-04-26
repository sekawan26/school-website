"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

async function ensureAuth() {
  if (!(await getSession())) throw new Error("Unauthorized");
}

export async function updateAdmissionStatus(formData: FormData) {
  await ensureAuth();
  const id = String(formData.get("id"));
  const status = String(formData.get("status"));
  if (!["MENUNGGU", "DITERIMA", "DITOLAK"].includes(status)) {
    throw new Error("Status tidak valid");
  }
  await prisma.admission.update({ where: { id }, data: { status } });
  revalidatePath("/admin/ppdb");
  revalidatePath("/admin");
}

export async function deleteAdmission(formData: FormData) {
  await ensureAuth();
  await prisma.admission.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/admin/ppdb");
  revalidatePath("/admin");
}
