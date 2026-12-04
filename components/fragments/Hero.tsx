import SplitText from "@/components/elements/SplitText";
import { motion } from "@/config/motion";
import { Profile } from "@/lib/types";

export default function Hero({ profile }: { profile: Profile }) {
  const [first, last] = profile.name.split(" ");
  const d = motion.delay.afterPreloader;

  return (
    <section className="hero">
      <div className="hero__media">
        <video src={profile.reel} autoPlay muted loop playsInline />
      </div>

      <div className="hero__meta container mono-label">
        <span>{profile.role}</span>
        <span>2026</span>
      </div>

      <h1 className="hero__title display">
        <SplitText text={first} as="span" className="hero__line" delay={d} />
        <SplitText
          text={last ?? ""}
          as="span"
          className="hero__line hero__line--indent"
          delay={d + 0.15}
        />
      </h1>

      <div className="hero__foot container mono-label">
        <span>{profile.tagline}</span>
        <span>Scroll down ↓</span>
      </div>
    </section>
  );
}
