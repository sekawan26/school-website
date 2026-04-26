import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  await clearSessionCookie();
  const url = new URL("/admin/login", request.url);
  return NextResponse.redirect(url, { status: 303 });
}

export async function GET(request: Request) {
  await clearSessionCookie();
  const url = new URL("/admin/login", request.url);
  return NextResponse.redirect(url);
}
