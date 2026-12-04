import { timingSafeEqual } from "crypto";

export function getAdminCredentials() {
  return {
    username:
      process.env.AUTH_USERNAME ?? process.env.NEXT_PUBLIC_AUTH_USERNAME ?? "",
    password:
      process.env.AUTH_PASSWORD ?? process.env.NEXT_PUBLIC_AUTH_PASSWORD ?? "",
  };
}

export function safeEqual(a: string, b: string) {
  const A = Buffer.from(a);
  const B = Buffer.from(b);
  return A.length === B.length && timingSafeEqual(A, B);
}
