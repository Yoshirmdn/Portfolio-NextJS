"use client";
import { useRef, ElementType } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "@/config/motion";
import { onIntroDone } from "@/lib/intro";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  onScroll?: boolean;
  intro?: boolean;
  delay?: number;
};

export default function SplitText({
  text,
  as: Tag = "span",
  className = "",
  onScroll = false,
  intro = false,
  delay = 0,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tween = gsap.from(ref.current!.querySelectorAll(".char"), {
        yPercent: 115,
        rotate: 6,
        duration: motion.duration.slow,
        ease: motion.ease.out,
        stagger: motion.stagger.chars,
        delay,
        paused: intro,
        scrollTrigger: onScroll
          ? { trigger: ref.current, start: "top 88%" }
          : undefined,
      });
      if (intro) return onIntroDone(() => tween.play());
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
