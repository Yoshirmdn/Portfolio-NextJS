"use client";
import { useRef, ElementType } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "@/config/motion";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  onScroll?: boolean;
  delay?: number;
};

export default function SplitText({
  text,
  as: Tag = "span",
  className = "",
  onScroll = false,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from(ref.current!.querySelectorAll(".char"), {
        yPercent: 115,
        rotate: 6,
        duration: motion.duration.base,
        ease: motion.ease.out,
        stagger: motion.stagger.chars,
        delay,
        scrollTrigger: onScroll
          ? { trigger: ref.current, start: "top 88%" }
          : undefined,
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={`split ${className}`} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span className="split__word" key={i} aria-hidden>
          {word.split("").map((c, j) => (
            <span className="char" key={j}>
              {c}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
