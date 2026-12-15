import { Suspense } from "react";
import { api } from "@/lib/api";
import PageFallback from "@/components/elements/PageFallback";
import SplitText from "@/components/elements/SplitText";
import ScrubText from "@/components/elements/ScrubText";
import Marquee from "@/components/elements/Marquee";
import Reveal from "@/components/elements/Reveal";
import LiveClock from "@/components/elements/LiveClock";
import AboutPortrait from "@/components/fragments/AboutPortrait";

const stack = [
  "Next.js",
  "React",
  "TypeScript",
  "Prisma",
  "PostgreSQL",
  "GSAP",
  "Three.js",
  "Laravel",
  "Tailwind",
];

const pad = (n: number) => String(n).padStart(2, "0");

async function AboutContent() {
  const p = await api.profile();
  return (
    <>
      <section className="page-head container">
        <SplitText text="About" as="h1" className="display page-head__title" />
        <span className="mono-label">{p.role}</span>
      </section>

      <Marquee items={p.keywords} className="display ab-marquee" speed={30} />

      <section className="container grid ab-intro">
        <div className="ab-intro__media">
          <AboutPortrait
            src="https://picsum.photos/seed/portrait/900/1200"
            alt={p.name}
            caption={`${p.name} — ${p.location}`}
          />
        </div>
        <div className="ab-intro__text">
          <span className="mono-label">(Hello)</span>
          <ScrubText text={p.statement} className="ab-statement display" />
        </div>
      </section>

      <section className="container grid ab-bio">
        <span className="mono-label ab-label">(Story)</span>
        <div className="ab-bio__body">
          {p.bio.map((t, i) => (
            <Reveal as="p" key={i} delay={i * 0.12}>
              {t}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container ab-services">
        <div className="ab-head mono-label">
          <span>(Services)</span>
          <span>{pad(p.services.length)}</span>
        </div>
        <ul>
          {p.services.map((s, i) => (
            <li key={s}>
              <Reveal className="ab-service" delay={i * 0.06}>
                <span className="mono-label">{pad(i + 1)}</span>
                <span className="display ab-service__title">{s}</span>
                <span className="ab-service__arrow">↗</span>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="ab-stack">
        <Marquee
          items={stack}
          className="display ab-stack__marquee"
          speed={40}
          reverse
        />
      </section>

      <section className="container grid ab-contact">
        <div className="ab-contact__meta mono-label">
          <p>(Based in)</p>
          <p>{p.location}</p>
          <p>
            <LiveClock timezone={p.timezone} />
          </p>
        </div>
        <a
          href={`mailto:${p.email}`}
          className="ab-contact__cta display"
          data-cursor="Email"
        >
          Let&apos;s talk ↗
        </a>
      </section>
    </>
  );
}

export default function AboutPage() {
  return (
    <Suspense fallback={<PageFallback />}>
      <AboutContent />
    </Suspense>
  );
}
