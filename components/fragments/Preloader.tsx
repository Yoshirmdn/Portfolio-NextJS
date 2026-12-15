"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "@/config/motion";
import { isIntroDone, markIntroDone } from "@/lib/intro";

gsap.registerPlugin(useGSAP);

export default function Preloader({ name }: { name: string }) {
  const root = useRef<HTMLDivElement>(null);
  const num = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      if (isIntroDone()) {
        gsap.set(root.current, { display: "none" });
        return;
      }

      const o = { v: 0 };
      gsap
        .timeline()
        .from(".preloader__name .char", {
          yPercent: 110,
          duration: motion.duration.base,
          ease: motion.ease.out,
          stagger: 0.03,
        })
        .to(
          o,
          {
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
          },
          0,
        )
        .to(".preloader__num, .preloader__name", {
          opacity: 0,
          y: -30,
          duration: 0.4,
          ease: "power2.in",
        })
        .to(root.current, {
          yPercent: -100,
          borderBottomLeftRadius: "50% 8vw",
          borderBottomRightRadius: "50% 8vw",
          duration: 1.1,
          ease: motion.ease.inOut,
        })
        .call(markIntroDone, [], "-=0.55")
        .set(root.current, { display: "none" });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="preloader">
      <span className="mono-label preloader__name">
        {name.split("").map((c, i) => (
          <span className="char-mask" key={i}>
            <span className="char">{c === " " ? "\u00A0" : c}</span>
          </span>
        ))}
      </span>
      <span ref={num} className="display preloader__num">
        000
      </span>
    </div>
  );
}
