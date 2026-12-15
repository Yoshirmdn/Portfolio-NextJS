"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "@/config/motion";
import { getLenis } from "@/lib/lenis";

gsap.registerPlugin(useGSAP);

type Props = {
  items: string[];
  speed?: number;
  className?: string;
  separator?: string;
  reverse?: boolean;
};

export default function Marquee({
  items,
  speed = motion.marquee.speed,
  className = "",
  separator = "✺",
  reverse = false,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const group = [...items, ...items];

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const base = reverse ? 1 : -1;
      const perSec = 50 / speed; // 50% = satu grup
      let x = reverse ? -50 : 0;
      let dir = base;
      let boost = 0;
      let paused = false;

      const el = root.current!;
      const enter = () => (paused = true);
      const leave = () => (paused = false);
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);

      const tick = (_: number, dtMs: number) => {
        if (paused) return;
        const v = getLenis()?.velocity ?? 0;
        if (Math.abs(v) > 0.05) dir = v > 0 ? base : -base;
        const target = Math.min(
          Math.abs(v) * motion.marquee.boost,
          motion.marquee.maxBoost,
        );
        boost += (target - boost) * 0.08;
        x += dir * perSec * (dtMs / 1000) * (1 + boost);
        if (x <= -50) x += 50;
        if (x > 0) x -= 50;
        gsap.set(track.current, { xPercent: x });
      };
      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      };
    },
    { scope: root, dependencies: [speed, reverse] },
  );

  return (
    <div ref={root} className={`marquee ${className}`}>
      <div ref={track} className="marquee__track">
        {[0, 1].map((n) => (
          <div className="marquee__group" key={n} aria-hidden={n === 1}>
            {group.map((item, i) => (
              <span className="marquee__item" key={i}>
                {item}
                <i>{separator}</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
