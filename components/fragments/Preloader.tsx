"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { motion } from "@/config/motion";
import { isIntroDone, markIntroDone } from "@/lib/intro";

gsap.registerPlugin(useGSAP);

const columns = [
  [0, 1],
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0],
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0],
];

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (isIntroDone()) {
        gsap.set(root.current, { display: "none" });
        return;
      }

      const strips = gsap.utils.toArray<HTMLElement>(".digit__strip");
      const rises = gsap.utils.toArray<HTMLElement>(".digit__rise");
      const o = { v: 0 };

      const place = (i: number, pos: number) =>
        gsap.set(strips[i], { yPercent: -pos * (100 / columns[i].length) });

      const render = () => {
        const v = o.v;
        place(0, clamp(v - 99));
        place(1, Math.floor(v / 10) + clamp((v % 10) - 9));
        place(2, v % 10);
      };

      render();
      gsap.set(rises, { yPercent: 110 });
      gsap
        .timeline()
        .to(rises, {
          yPercent: 0,
          duration: 0.8,
          ease: motion.ease.out,
          stagger: 0.08,
        })
        .to(
          o,
          {
            v: 100,
            duration: motion.preloader.count,
            ease: "power2.inOut",
            onUpdate: render,
          },
          "+=0.1",
        )
        .to({}, { duration: 0.3 })
        .to(root.current, {
          yPercent: -100,
          duration: 1.1,
          ease: motion.ease.inOut,
        })
        .call(markIntroDone, [], "-=0.5")
        .set(root.current, { display: "none" });
    },
    { scope: root },
  );

  return (
    <div ref={root} className="preloader">
      <div className="preloader__count display" aria-label="Loading">
        {columns.map((cells, i) => (
          <span className="digit" key={i} aria-hidden>
            <span className="digit__rise">
              <span className="digit__strip">
                {cells.map((c, j) => (
                  <span className="digit__cell" key={j}>
                    {c}
                  </span>
                ))}
              </span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
