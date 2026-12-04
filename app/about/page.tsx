import { Suspense } from "react";
import { api } from "@/lib/api";
import PageFallback from "@/components/elements/PageFallback";
import SplitText from "@/components/elements/SplitText";

async function AboutContent() {
  const p = await api.profile();
  return (
    <>
      <section className="page-head container">
        <SplitText text="About" as="h1" className="display page-head__title" />
        <span className="mono-label">{p.role}</span>
      </section>

      <section className="container grid about">
        <div className="about__bio">
          {p.bio.map((t, i) => (
            <p key={i}>{t}</p>
          ))}
        </div>
        <ul className="about__services mono-label">
          <li>(Services)</li>
          {p.services.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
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
