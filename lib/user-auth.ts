import "server-only";

import { createHmac, randomBytes, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { promisify } from "node:util";
import { cookies } from "next/headers";

const scrypt = promisify(scryptCallback);
const localUsersFile = path.join(process.cwd(), "data", "users.json");
const privateUsersPath = "private/users.json";
export const USER_COOKIE = "jcl_customer_session";

type StoredUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};

export type CurrentUser = Pick<StoredUser, "id" | "name" | "email" | "createdAt">;

function sessionSecret() {
  const value = process.env.USER_SESSION_SECRET;
  if (!value || value.length < 32) throw new Error("USER_SESSION_SECRET must contain at least 32 characters.");
  return value;
}

function sign(payload: string) {
  return createHmac("sha256", sessionSecret()).update(payload).digest("base64url");
}

function equalText(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function userStorageReady() {
  return process.env.NODE_ENV !== "production" || Boolean(process.env.BLOB_STORE_ID);
}

export async function getUsers(): Promise<StoredUser[]> {
  if (process.env.BLOB_STORE_ID) {
    const { get } = await import("@vercel/blob");
    const result = await get(privateUsersPath, { access: "private", useCache: false });
    if (!result || result.statusCode !== 200) return [];
    return await new Response(result.stream).json() as StoredUser[];
  }
  try {
    return JSON.parse(await fs.readFile(localUsersFile, "utf8")) as StoredUser[];
  } catch {
    return [];
  }
}

export async function saveUsers(users: StoredUser[]) {
  if (process.env.BLOB_STORE_ID) {
    const { put } = await import("@vercel/blob");
    await put(privateUsersPath, JSON.stringify(users, null, 2), { access: "private", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json" });
    return;
  }
  if (process.env.NODE_ENV === "production") throw new Error("Private user storage is not configured.");
  await fs.writeFile(localUsersFile, `${JSON.stringify(users, null, 2)}\n`, "utf8");
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("hex");
  const hash = await scrypt(password, salt, 64) as Buffer;
  return `${salt}:${hash.toString("hex")}`;
}

export async function verifyPassword(password: string, encoded: string) {
  const [salt, expectedHex] = encoded.split(":");
  if (!salt || !expectedHex) return false;
  const actual = await scrypt(password, salt, 64) as Buffer;
  const expected = Buffer.from(expectedHex, "hex");
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export function createUserSession(user: CurrentUser) {
  const payload = Buffer.from(JSON.stringify({ id: user.id, email: user.email, name: user.name, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function verifyUserSession(token?: string): { id: string; email: string; name: string } | null {
  if (!token) return null;
  const [payload, signature] = token.split(".");
  if (!payload || !signature || !equalText(signature, sign(payload))) return null;
  try {
    const session = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { id?: string; email?: string; name?: string; exp?: number };
    return session.id && session.email && session.name && typeof session.exp === "number" && session.exp > Date.now() ? { id: session.id, email: session.email, name: session.name } : null;
  } catch {
    return null;
  }
}

export async function getCurrentUser(): Promise<CurrentUser | null> {
  const store = await cookies();
  const session = verifyUserSession(store.get(USER_COOKIE)?.value);
  if (!session) return null;
  const user = (await getUsers()).find(candidate => candidate.id === session.id && candidate.email === session.email);
  return user ? { id: user.id, name: user.name, email: user.email, createdAt: user.createdAt } : null;
}
