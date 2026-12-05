import { NextResponse } from "next/server";
import { createUserSession, getUsers, USER_COOKIE, verifyPassword } from "@/lib/user-auth";

export async function POST(request: Request) {
  const input = await request.json().catch(() => null) as { email?: string; password?: string } | null;
  const email = input?.email?.trim().toLowerCase() ?? "";
  const password = input?.password ?? "";
  const user = (await getUsers()).find(candidate => candidate.email === email);
  if (!user || !await verifyPassword(password, user.passwordHash)) return NextResponse.json({ error: "Invalid email or password." }, { status: 401 });
  const response = NextResponse.json({ ok: true });
  response.cookies.set(USER_COOKIE, createUserSession(user), { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", maxAge: 7 * 24 * 60 * 60, path: "/" });
  return response;
}
