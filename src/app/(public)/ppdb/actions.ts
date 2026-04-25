"use server";

import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { generateRegistrationNumber } from "@/lib/utils";

const schema = z.object({
  fullName: z.string().min(2),
  gender: z.enum(["L", "P"]),
  birthPlace: z.string().optional(),
  birthDate: z.string().optional(),
  address: z.string().min(5),
  phone: z.string().min(8),
  email: z.string().email().optional().or(z.literal("")),
  previousSchool: z.string().min(2),
  parentName: z.string().min(2),
  parentPhone: z.string().min(8),
  programChoice: z.string().min(1),
  notes: z.string().optional(),
});

export async function submitAdmission(formData: FormData) {
  const raw = Object.fromEntries(formData.entries());
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false as const,
      msg: parsed.error.issues[0]?.message ?? "Data tidak valid.",
    };
  }
  const data = parsed.data;
  let registrationNo = generateRegistrationNumber();
  for (let i = 0; i < 5; i++) {
    const exists = await prisma.admission.findUnique({ where: { registrationNo } });
    if (!exists) break;
    registrationNo = generateRegistrationNumber();
  }
  await prisma.admission.create({
    data: {
      registrationNo,
      fullName: data.fullName,
      gender: data.gender,
      birthPlace: data.birthPlace || null,
      birthDate: data.birthDate ? new Date(data.birthDate) : null,
      address: data.address,
      phone: data.phone,
      email: data.email || null,
      previousSchool: data.previousSchool,
      parentName: data.parentName,
      parentPhone: data.parentPhone,
      programChoice: data.programChoice,
      notes: data.notes || null,
    },
  });
  return { ok: true as const, registrationNo };
}
