"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "@/config/motion";

gsap.registerPlugin(useGSAP);

export default function Preloader({ name }: { name: string }) {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const o = { v: 0 };
      gsap
        .timeline()
        .to(o, {
          v: 100,
          duration: motion.preloader.count,
          ease: "power2.inOut",
          onUpdate: () => {
            if (num.current)
              num.current.textContent = String(Math.round(o.v)).padStart(
                3,
                "0",
              );
          },
        })
        .to(root.current, {
          yPercent: -100,
          duration: motion.duration.base,
          ease: motion.ease.inOut,
        })
        .set(root.current, { display: "none" });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="preloader">
      <span className="mono-label">{name}</span>
      <span ref={num} className="display preloader__num">
        000
      </span>
    </div>
  );
}
