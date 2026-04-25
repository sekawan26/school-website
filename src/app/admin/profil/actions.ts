"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";

const schema = z.object({
  name: z.string().min(2),
  tagline: z.string().min(2),
  vision: z.string().min(5),
  mission: z.string().min(5),
  history: z.string().min(5),
  address: z.string().min(2),
  phone: z.string().min(2),
  email: z.string().email(),
  logoUrl: z.string().optional(),
  heroImage: z.string().optional(),
  facebookUrl: z.string().optional(),
  instagramUrl: z.string().optional(),
  youtubeUrl: z.string().optional(),
});

export async function updateProfile(formData: FormData) {
  if (!(await getSession())) throw new Error("Unauthorized");
  const d = schema.parse(Object.fromEntries(formData.entries()));
  await prisma.schoolProfile.upsert({
    where: { id: 1 },
    create: { id: 1, ...d, logoUrl: d.logoUrl || null, heroImage: d.heroImage || null, facebookUrl: d.facebookUrl || null, instagramUrl: d.instagramUrl || null, youtubeUrl: d.youtubeUrl || null },
    update: { ...d, logoUrl: d.logoUrl || null, heroImage: d.heroImage || null, facebookUrl: d.facebookUrl || null, instagramUrl: d.instagramUrl || null, youtubeUrl: d.youtubeUrl || null },
  });
  revalidatePath("/", "layout");
}
