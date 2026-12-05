import { NextResponse } from "next/server";
import { USER_COOKIE } from "@/lib/user-auth";

export async function POST(request: Request) {
  const response = NextResponse.redirect(new URL("/account/login", request.url), 303);
  response.cookies.set(USER_COOKIE, "", { expires: new Date(0), path: "/" });
  return response;
}
