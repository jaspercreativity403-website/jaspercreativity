import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { createUserSession, getUsers, hashPassword, saveUsers, USER_COOKIE, userStorageReady } from "@/lib/user-auth";

export async function POST(request: Request) {
  if (!userStorageReady()) return NextResponse.json({ error: "Customer accounts are temporarily unavailable." }, { status: 503 });
  const input = await request.json().catch(() => null) as { name?: string; email?: string; password?: string } | null;
  const name = input?.name?.trim().slice(0, 120) ?? "";
  const email = input?.email?.trim().toLowerCase().slice(0, 180) ?? "";
  const password = input?.password ?? "";
  if (name.length < 2 || !email.includes("@") || password.length < 10) return NextResponse.json({ error: "Enter your name, a valid email and a password of at least 10 characters." }, { status: 400 });
  const users = await getUsers();
  if (users.some(user => user.email === email)) return NextResponse.json({ error: "An account already exists for this email. Please sign in." }, { status: 409 });

  const user = { id: randomUUID(), name, email, passwordHash: await hashPassword(password), createdAt: new Date().toISOString() };
  users.push(user);
  await saveUsers(users);
  const response = NextResponse.json({ ok: true }, { status: 201 });
  response.cookies.set(USER_COOKIE, createUserSession(user), { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", maxAge: 7 * 24 * 60 * 60, path: "/" });
  return response;
}
