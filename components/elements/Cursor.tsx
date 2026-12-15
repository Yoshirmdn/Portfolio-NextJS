"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function Cursor() {
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;
    const el = root.current!;
    const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3" });

    const move = (e: MouseEvent) => {
      el.dataset.ready = "true";
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const tagged = t.closest<HTMLElement>("[data-cursor]");
      if (tagged) {
        label.current!.textContent = tagged.dataset.cursor ?? "";
        el.dataset.state = "label";
      } else if (t.closest("a, button")) {
        el.dataset.state = "link";
      } else {
        el.dataset.state = "";
      }
    };
    const leave = () => (el.dataset.ready = "false");

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.documentElement.removeEventListener("mouseleave", leave);
    };
  });

  return (
    <div ref={root} className="cursor" aria-hidden>
      <div className="cursor__dot">
        <span ref={label} className="mono-label" />
      </div>
    </div>
  );
}
