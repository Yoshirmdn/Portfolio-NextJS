"use client";
import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "@/config/motion";
import { Experiment } from "@/lib/types";

gsap.registerPlugin(useGSAP, Draggable, ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, "0");

export default function BreakSlider({ items }: { items: Experiment[] }) {
  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);

  const metrics = () => {
    const t = track.current!;
    const card = t.children[0] as HTMLElement | undefined;
    if (!card) return { step: 1, minX: 0 };
    const gap = parseFloat(getComputedStyle(t).columnGap) || 0;
    const step = card.getBoundingClientRect().width + gap;
    const minX = -Math.max(0, t.scrollWidth - viewport.current!.clientWidth);
    return { step, minX };
  };

  const goTo = (i: number) => {
    const { step, minX } = metrics();
    const n = gsap.utils.clamp(0, items.length - 1, i);
    indexRef.current = n;
    setIndex(n);
    gsap.to(track.current, {
      x: Math.max(minX, -n * step),
      duration: 1.1,
      ease: motion.ease.out,
      overwrite: true,
    });
  };

  useGSAP(
    () => {
      if (items.length === 0) return;

      const sync = (x: number) => {
        const { step } = metrics();
        const n = gsap.utils.clamp(0, items.length - 1, Math.round(-x / step));
        if (n !== indexRef.current) {
          indexRef.current = n;
          setIndex(n);
        }
      };

      const [d] = Draggable.create(track.current, {
        type: "x",
        cursor: "grab",
        activeCursor: "grabbing",
        bounds: { minX: metrics().minX, maxX: 0 },
        edgeResistance: 0.8,
        onDrag() {
          sync(this.x);
        },
        onDragEnd() {
          goTo(Math.round(-this.x / metrics().step));
        },
      });

      const onResize = () => d.applyBounds({ minX: metrics().minX, maxX: 0 });
      window.addEventListener("resize", onResize);

      gsap.from(".slider__card", {
        xPercent: 20,
        opacity: 0,
        duration: motion.duration.slow,
        ease: motion.ease.out,
        stagger: 0.1,
        scrollTrigger: { trigger: viewport.current, start: "top 85%" },
      });

      return () => {
        window.removeEventListener("resize", onResize);
        d.kill();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="slider">
      <div className="container slider__bar mono-label">
        <span>
          {pad(index + 1)} / {pad(items.length)}
        </span>
        <div className="slider__nav">
          <button onClick={() => goTo(index - 1)} disabled={index === 0}>
            ← Prev
          </button>
          <button
            onClick={() => goTo(index + 1)}
            disabled={index === items.length - 1}
          >
            Next →
          </button>
        </div>
      </div>

      <div ref={viewport} className="slider__viewport" data-cursor="Drag">
        <ul ref={track} className="slider__track container">
          {items.map((e, i) => (
            <li key={e.id} className="slider__card">
              <div className="slider__img">
                <img src={e.cover} alt={e.title} draggable={false} />
              </div>
              <div className="slider__meta mono-label">
                <span>
                  {pad(i + 1)} {e.title}
                </span>
                <span>
                  {e.tool} · {e.year}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
