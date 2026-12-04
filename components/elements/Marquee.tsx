import { CSSProperties } from "react";
import { motion } from "@/config/motion";

type Props = {
  items: string[];
  speed?: number;
  className?: string;
  separator?: string;
};

export default function Marquee({
  items,
  speed = motion.marquee.speed,
  className = "",
  separator = "✺",
}: Props) {
  const group = [...items, ...items];
  return (
    <div
      className={`marquee ${className}`}
      style={{ "--speed": `${speed}s` } as CSSProperties}
    >
      <div className="marquee__track">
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
