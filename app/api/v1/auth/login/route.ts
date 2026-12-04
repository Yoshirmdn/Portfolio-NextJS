import { NextResponse } from "next/server";
import { signToken, COOKIE, cookieOptions } from "@/lib/auth";
import { getAdminCredentials, safeEqual } from "@/lib/credentials";

export async function POST(req: Request) {
  const { username = "", password = "" } = await req.json().catch(() => ({}));
  const admin = getAdminCredentials();

  if (!admin.username || !admin.password) {
    return NextResponse.json(
      { error: "Kredensial admin belum diatur di env" },
      { status: 500 },
    );
  }

  const ok =
    safeEqual(String(username), admin.username) &&
    safeEqual(String(password), admin.password);
  if (!ok)
    return NextResponse.json(
      { error: "Username atau password salah" },
      { status: 401 },
    );

  const res = NextResponse.json({ data: { ok: true } });
  res.cookies.set(
    COOKIE,
    await signToken(admin.username, "credentials"),
    cookieOptions,
  );
  return res;
}
