"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const lines = ["Crafting", "Motion", "With Meaning"];

export default function Statement() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".stm__char",
        { clipPath: "inset(0% 100% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.04,
          scrollTrigger: {
            trigger: ".stm__text",
            start: "top 70%",
            once: true,
          },
        },
      );
      gsap.from(".stm__tag", {
        opacity: 0,
        y: 12,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.2,
        delay: 0.4,
        scrollTrigger: { trigger: ".stm__text", start: "top 70%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="stm">
      <h2 className="stm__text display" aria-label={lines.join(" ")}>
        {lines.map((line, i) => (
          <span className="stm__line" key={line} aria-hidden>
            {i === 0 && (
              <span className="stm__tag stm__tag--l">
                Purposeful
                <br />
                Design
              </span>
            )}
            {i === 1 && (
              <span className="stm__tag stm__tag--r">
                Narrative through
                <br />
                Interaction
              </span>
            )}
            {line.split("").map((c, j) => (
              <span className="stm__char" key={j}>
                {c === " " ? "\u00A0" : c}
              </span>
            ))}
          </span>
        ))}
      </h2>
    </section>
  );
}
