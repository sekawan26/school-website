"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Email tidak valid"),
  subject: z.string().min(3, "Subjek minimal 3 karakter"),
  content: z.string().min(10, "Pesan minimal 10 karakter"),
});

export async function sendContactMessage(formData: FormData) {
  const parsed = schema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    subject: formData.get("subject"),
    content: formData.get("content"),
  });
  if (!parsed.success) {
    return {
      ok: false,
      msg: parsed.error.issues[0]?.message ?? "Data tidak valid.",
    };
  }
  await prisma.message.create({ data: parsed.data });
  return {
    ok: true,
    msg: "Terima kasih, pesan Anda telah kami terima.",
  };
}
