"use client";
import { useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

let previous: string | null = null;

export default function Template({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const changed = previous !== null && previous !== pathname;
      previous = pathname;
      if (!changed) return;
      gsap.from(ref.current, {
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        clearProps: "opacity",
      });
    },
    { scope: ref, dependencies: [pathname] },
  );

  return <div ref={ref}>{children}</div>;
}
