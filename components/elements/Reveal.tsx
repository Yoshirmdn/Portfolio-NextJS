"use client";
import { useRef, ElementType } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "@/config/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {
  children: React.ReactNode;
  as?: ElementType;
  className?: string;
  variant?: "up" | "image";
  delay?: number;
};

export default function Reveal({
  children,
  as: Tag = "div",
  className = "",
  variant = "up",
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current!;
      const scrollTrigger = { trigger: el, start: "top 88%", once: true };

      if (variant === "image") {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.3,
            ease: motion.ease.inOut,
            delay,
            scrollTrigger,
          },
        );
        const img = el.querySelector("img");
        if (img)
          gsap.from(img, {
            scale: 1.4,
            duration: 1.8,
            ease: motion.ease.out,
            delay,
            scrollTrigger,
          });
        return;
      }

      gsap.from(el, {
        y: 48,
        opacity: 0,
        duration: motion.duration.slow,
        ease: motion.ease.out,
        delay,
        scrollTrigger,
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
