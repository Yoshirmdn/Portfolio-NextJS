import { NextRequest, NextResponse } from "next/server";
import { signToken, COOKIE, cookieOptions } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const saved = req.cookies.get("oauth_state")?.value;

  const fail = (reason: string) =>
    NextResponse.redirect(new URL(`/dashboard/login?error=${reason}`, req.url));

  if (!code || !state || state !== saved) return fail("state");

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      redirect_uri: process.env.GOOGLE_REDIRECT_URI!,
      grant_type: "authorization_code",
    }),
  });
  if (!tokenRes.ok) return fail("token");

  const { access_token } = await tokenRes.json();
  const infoRes = await fetch(
    "https://openidconnect.googleapis.com/v1/userinfo",
    {
      headers: { Authorization: `Bearer ${access_token}` },
    },
  );
  if (!infoRes.ok) return fail("token");

  const info = await infoRes.json();
  const allowed = process.env.ADMIN_EMAIL?.toLowerCase();
  if (
    !info.email_verified ||
    !allowed ||
    String(info.email).toLowerCase() !== allowed
  ) {
    return fail("forbidden");
  }

  const res = NextResponse.redirect(new URL("/dashboard", req.url));
  res.cookies.set(COOKIE, await signToken(info.email, "google"), cookieOptions);
  res.cookies.delete("oauth_state");
  return res;
}
