"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LiveClock from "@/components/elements/LiveClock";

const nav = [
  { href: "/", label: "Home" },
  { href: "/works", label: "Works" },
  { href: "/break", label: "Break" },
  { href: "/about", label: "About" },
];

type Props = { location: string; coords: string; timezone: string };

export default function Header({ location, coords, timezone }: Props) {
  const pathname = usePathname();

  return (
    <header className="header">
      <div className="mono-label header__info">
        <span className="header__dot" />
        <span>{location}</span>
        <LiveClock timezone={timezone} short />
        <span className="header__coords">{coords}</span>
      </div>
      <nav className="header__nav">
        {nav.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={`mono-label ${pathname === n.href ? "is-active" : ""}`}
          >
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
