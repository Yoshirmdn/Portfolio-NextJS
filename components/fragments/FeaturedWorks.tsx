"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ArrowLink from "@/components/elements/ArrowLink";
import { motion } from "@/config/motion";
import { Work } from "@/lib/types";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const keywords = ["Conceptual", "Expressive", "Immersive"];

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
      const rot = gsap.quickTo(preview.current, "rotation", {
        duration: 0.6,
        ease: "power3",
      });
      let lastX = 0;
      const move = (e: MouseEvent) => {
        x(e.clientX);
        y(e.clientY);
        rot(gsap.utils.clamp(-12, 12, (e.clientX - lastX) * 0.4));
        lastX = e.clientX;
      };
      window.addEventListener("mousemove", move);

      // Baris masuk bertahap
      const rows = gsap.utils.toArray<HTMLElement>(".featured__list li");
      gsap.set(rows, { y: 70, opacity: 0 });
      ScrollTrigger.batch(rows, {
        start: "top 92%",
        once: true,
        onEnter: (els) =>
          gsap.to(els, {
            y: 0,
            opacity: 1,
            duration: motion.duration.slow,
            ease: motion.ease.out,
            stagger: motion.stagger.rows,
          }),
      });
      gsap.from(".featured__head", {
        opacity: 0,
        y: 24,
        duration: motion.duration.base,
        ease: motion.ease.out,
        scrollTrigger: { trigger: ".featured__head", start: "top 90%" },
      });

      return () => window.removeEventListener("mousemove", move);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="featured container">
      <div className="featured__head">
        <div className="featured__intro">
          <span className="mono-label">(Featured works)</span>
          <span className="mono-label featured__tagline">
            Carefully chosen narratives / Curated
          </span>
        </div>
        <ul className="featured__keywords mono-label">
          {keywords.map((k) => (
            <li key={k}>{k}</li>
          ))}
        </ul>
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
