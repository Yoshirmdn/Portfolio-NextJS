"use client";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onIntroDone } from "@/lib/intro";
import { Profile } from "@/lib/types";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const RATIO = 1.615;

export default function Hero({ profile }: { profile: Profile }) {
  const root = useRef<HTMLElement>(null);

  const name = profile.name;
  const role = profile.role.split(" ");
  const left = role.length > 1 ? `A ${role[0]}` : "A";
  const right = role.length > 1 ? role.slice(1).join(" ") : role[0];

  useGSAP(
    () => {
      const el = root.current!;
      const nameEl = el.querySelector<HTMLElement>(".hero__name")!;
      const inner = el.querySelector<HTMLElement>(".hero__name-inner")!;
      const wordL = el.querySelector<HTMLElement>(".hero__word--l")!;
      const wordR = el.querySelector<HTMLElement>(".hero__word--r")!;
      const W = () => window.innerWidth;
      const H = () => window.innerHeight;

      const fit = () => {
        nameEl.style.fontSize = "100px";
        const cs = getComputedStyle(nameEl);
        const avail =
          nameEl.clientWidth -
          parseFloat(cs.paddingLeft) -
          parseFloat(cs.paddingRight);
        const fitted = (100 * avail) / inner.getBoundingClientRect().width;
        nameEl.style.fontSize = `${Math.min(fitted, W() * 0.2)}px`;
      };
      fit();
      document.fonts?.ready.then(() => {
        fit();
        ScrollTrigger.refresh();
      });
      window.addEventListener("resize", fit);

      gsap.set(".hero__card, .hero__labels", { xPercent: -50 });
      gsap.set(".hero__word", { yPercent: -50 });
      gsap.set(".hero__char", { clipPath: "inset(-30% 100% -30% -5%)" });
      gsap.set(nameEl, {
        y: () => H() / 2 - (nameEl.offsetTop + nameEl.offsetHeight / 2),
      });
      gsap.set(".hero__word-inner", { yPercent: 110 });
      gsap.set(".hero__card", { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(".hero__labels, .hero__scroll", { opacity: 0 });

      const intro = gsap
        .timeline({ paused: true })
        .to(".hero__char", {
          clipPath: "inset(-30% -5% -30% -5%)",
          duration: 0.6,
          ease: "power3.out",
          stagger: { each: 0.06, from: "random" },
        })
        .to(nameEl, { y: 0, duration: 1.1, ease: "expo.inOut" }, "+=0.15")
        .to(
          ".hero__word-inner",
          { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.12 },
          "-=0.55",
        )
        .to(
          ".hero__card",
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "expo.out" },
          "<",
        )
        .to(
          ".hero__labels, .hero__scroll",
          { opacity: 1, duration: 0.8 },
          "-=0.6",
        );
      const off = onIntroDone(() => intro.play());

      const gap = (node: HTMLElement) =>
        parseFloat(getComputedStyle(node).fontSize) * 0.3;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });

      tl.to(".hero__scroll", { opacity: 0, duration: 0.08 }, 0)
        .to(
          wordL,
          {
            x: () =>
              W() / 2 - gap(wordL) / 2 - wordL.offsetWidth - wordL.offsetLeft,
            duration: 0.4,
          },
          0,
        )
        .to(
          wordR,
          {
            x: () => W() / 2 + gap(wordR) / 2 - wordR.offsetLeft,
            duration: 0.4,
          },
          0,
        )
        .to(".hero__labels", { width: () => W() * 0.1, duration: 0.4 }, 0)
        .to(
          ".hero__card",
          {
            width: () => W() * 0.97,
            height: () => (W() * 0.97) / RATIO,
            top: () => H() * 0.88,
            duration: 0.45,
          },
          0,
        )
        .to(
          ".hero__card",
          { width: () => W(), height: () => H(), top: 0, duration: 0.45 },
          0.45,
        )
        .to(".hero__word, .hero__labels", { opacity: 0, duration: 0.12 }, 0.45);

      return () => {
        off();
        window.removeEventListener("resize", fit);
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero">
      <div className="hero__sticky">
        <h1 className="hero__name display" aria-label={name}>
          <span className="hero__name-inner" aria-hidden>
            {name.split(" ").map((w, i) => (
              <span className="hero__group" key={i}>
                {w.split("").map((c, j) => (
                  <span className="hero__char" key={j}>
                    {c}
                  </span>
                ))}
              </span>
            ))}
          </span>
        </h1>

        <div className="hero__labels mono-label">
          <span>Web Development</span>
          <span>2026</span>
        </div>

        <div className="hero__word hero__word--l display">
          <span className="hero__word-inner">{left}</span>
        </div>
        <div className="hero__word hero__word--r display">
          <span className="hero__word-inner">{right}</span>
        </div>

        <div className="hero__card">
          {profile.reel ? (
            <video src={profile.reel} autoPlay muted loop playsInline />
          ) : (
            <div className="hero__card-fallback" />
          )}
        </div>

        <span className="hero__scroll mono-label">Scroll down</span>
      </div>
    </section>
  );
}
