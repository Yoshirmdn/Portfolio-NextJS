"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

let firstRender = true;

export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (firstRender) {
        firstRender = false;
        return;
      }
      gsap.from(ref.current, {
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        clearProps: "opacity",
      });
    },
    { scope: ref },
  );

  return <div ref={ref}>{children}</div>;
}
