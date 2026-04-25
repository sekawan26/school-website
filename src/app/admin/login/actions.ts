"use server";

import { authenticate, createSessionToken, setSessionCookie } from "@/lib/auth";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  if (!email || !password) {
    return { ok: false as const, msg: "Email dan password wajib diisi." };
  }
  const user = await authenticate(email, password);
  if (!user) {
    return { ok: false as const, msg: "Email atau password salah." };
  }
  const token = await createSessionToken({
    userId: user.id,
    email: user.email,
    name: user.name,
    role: user.role,
  });
  await setSessionCookie(token);
  return { ok: true as const };
}
