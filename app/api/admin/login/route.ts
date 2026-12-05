import { NextResponse } from "next/server";
import { ADMIN_COOKIE, createAdminSession, credentialsAreConfigured, verifyCredentials } from "@/lib/admin-auth";

export async function POST(request: Request) {
  if (!credentialsAreConfigured()) {
    return NextResponse.json({ error: "Admin access has not been configured on this server." }, { status: 503 });
  }

  const body = await request.json().catch(() => null) as { email?: string; password?: string } | null;
  if (!body?.email || !body.password || !verifyCredentials(body.email, body.password)) {
    return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE, createAdminSession(), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 8,
    path: "/",
  });
  return response;
}
