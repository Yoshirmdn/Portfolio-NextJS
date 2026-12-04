"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { call } from "@/lib/client";

const nav = [
  { href: "/dashboard/works", label: "Works" },
  { href: "/dashboard/break", label: "Break" },
  { href: "/dashboard/profile", label: "Profile" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  async function logout() {
    await call("/auth/logout", "POST");
    router.replace("/dashboard/login");
    router.refresh();
  }

  return (
    <aside className="dash__side">
      <p className="display dash__brand">Admin</p>
      <nav className="mono-label">
        {nav.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={pathname.startsWith(n.href) ? "is-active" : ""}
          >
            {n.label}
          </Link>
        ))}
        <Link href="/" target="_blank">
          Lihat situs ↗
        </Link>
      </nav>
      <button className="dash-btn" onClick={logout}>
        Keluar
      </button>
    </aside>
  );
}
