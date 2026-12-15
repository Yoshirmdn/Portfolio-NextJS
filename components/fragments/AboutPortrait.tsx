"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "@/config/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function AboutPortrait({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const once = { trigger: root.current, start: "top 85%", once: true };
      gsap.fromTo(
        ".ab-portrait",
        { clipPath: "inset(100% 0% 0% 0%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.4,
          ease: motion.ease.inOut,
          scrollTrigger: once,
        },
      );
      gsap.from(".ab-portrait img", {
        scale: 1.35,
        duration: 2,
        ease: motion.ease.out,
        scrollTrigger: once,
      });
      gsap.fromTo(
        ".ab-portrait img",
        { yPercent: -8 },
        {
          yPercent: 8,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
      gsap.from(".ab-caption", {
        opacity: 0,
        y: 16,
        duration: 1,
        delay: 0.6,
        ease: motion.ease.soft,
        scrollTrigger: once,
      });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="ab-media">
      <div className="ab-portrait">
        <img src={src} alt={alt} />
      </div>
      <p className="ab-caption mono-label">{caption}</p>
    </div>
  );
}
