import { NextRequest, NextResponse } from "next/server";
import { COOKIE, verifyToken } from "@/lib/auth";

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const token = req.cookies.get(COOKIE)?.value;
  const valid = token ? !!(await verifyToken(token)) : false;

  if (pathname === "/dashboard/login") {
    return valid
      ? NextResponse.redirect(new URL("/dashboard", req.url))
      : NextResponse.next();
  }
  if (!valid)
    return NextResponse.redirect(new URL("/dashboard/login", req.url));
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*"] };
