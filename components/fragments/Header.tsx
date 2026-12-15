"use client";
import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LiveClock from "@/components/elements/LiveClock";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const nav = [
  { href: "/", label: "Home" },
  { href: "/works", label: "Works" },
  { href: "/break", label: "Break" },
  { href: "/about", label: "About" },
];

type Props = { location: string; coords: string; timezone: string };

export default function Header({ location, coords, timezone }: Props) {
  const pathname = usePathname();
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      let hidden = false;
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const shouldHide = self.direction === 1 && self.scroll() > 200;
          if (shouldHide === hidden) return;
          hidden = shouldHide;
          gsap.to(root.current, {
            yPercent: hidden ? -130 : 0,
            duration: 0.6,
            ease: "power3.out",
            overwrite: true,
          });
        },
      });
      return () => st.kill();
    },
    { scope: root },
  );

  return (
    <header ref={root} className="header">
      <div className="mono-label header__loc">
        <div>{location}</div>
        <div>{coords}</div>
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
      <div className="mono-label header__time">
        <LiveClock timezone={timezone} />
      </div>
    </header>
  );
}
