"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitText from "@/components/elements/SplitText";
import { onIntroDone } from "@/lib/intro";
import { Profile } from "@/lib/types";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Hero({ profile }: { profile: Profile }) {
  const root = useRef<HTMLElement>(null);
  const [first, last] = profile.name.split(" ");

  useGSAP(
    () => {
      gsap.set(".hero__video", { scale: 1.3 });
      gsap.set(".hero__meta, .hero__foot", { opacity: 0, y: 16 });
      const off = onIntroDone(() => {
        gsap.to(".hero__video", {
          scale: 1,
          duration: 2.2,
          ease: "expo.out",
        });
        gsap.to(".hero__meta, .hero__foot", {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          delay: 0.5,
          stagger: 0.1,
        });
      });

      const st = {
        trigger: root.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      };
      gsap.to(".hero__media", {
        yPercent: 25,
        ease: "none",
        scrollTrigger: st,
      });
      gsap.to(".hero__line:nth-child(1)", {
        xPercent: -10,
        ease: "none",
        scrollTrigger: st,
      });
      gsap.to(".hero__line:nth-child(2)", {
        xPercent: 10,
        ease: "none",
        scrollTrigger: st,
      });
      gsap.to(".hero__foot", {
        opacity: 0,
        ease: "none",
        scrollTrigger: { ...st, end: "30% top" },
      });

      return off;
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero">
      <div className="hero__media">
        {profile.reel ? (
          <video
            className="hero__video"
            src={profile.reel}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <div className="hero__video hero__video--fallback" />
        )}
      </div>

      <div className="hero__meta container mono-label">
        <span>{profile.role}</span>
        <span>2026</span>
      </div>

      <h1 className="hero__title display">
        <SplitText text={first} as="span" className="hero__line" intro />
        <SplitText
          text={last ?? ""}
          as="span"
          className="hero__line hero__line--indent"
          intro
          delay={0.15}
        />
      </h1>

      <div className="hero__foot container mono-label">
        <span>{profile.tagline}</span>
        <span>Scroll down ↓</span>
      </div>
    </section>
  );
}
