"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import ArrowLink from "@/components/elements/ArrowLink";
import { Work } from "@/lib/types";

gsap.registerPlugin(useGSAP);

export default function FeaturedWorks({ works }: { works: Work[] }) {
  const root = useRef<HTMLElement>(null);
  const preview = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);

  useGSAP(
    () => {
      const x = gsap.quickTo(preview.current, "x", {
        duration: 0.5,
        ease: "power3",
      });
      const y = gsap.quickTo(preview.current, "y", {
        duration: 0.5,
        ease: "power3",
      });
      const move = (e: MouseEvent) => {
        x(e.clientX);
        y(e.clientY);
      };
      window.addEventListener("mousemove", move);
      return () => window.removeEventListener("mousemove", move);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="featured container">
      <div className="featured__head">
        <span className="mono-label">(Featured works)</span>
        <ArrowLink href="/works">See all work</ArrowLink>
      </div>

      <ul className="featured__list" onMouseLeave={() => setActive(null)}>
        {works.map((w, i) => (
          <li key={w.slug} onMouseEnter={() => setActive(i)}>
            <Link href={`/works/${w.slug}`} className="featured__row">
              <span className="mono-label">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="featured__title display">{w.title}</span>
              <span className="mono-label featured__cat">{w.category}</span>
              <span className="mono-label">{w.year}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div
        ref={preview}
        className="featured__preview"
        data-visible={active !== null}
      >
        {works.map((w, i) => (
          <img key={w.slug} src={w.cover} alt="" data-on={active === i} />
        ))}
      </div>
    </section>
  );
}
