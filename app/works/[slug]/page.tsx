import { Suspense } from "react";
import { notFound } from "next/navigation";
import { api } from "@/lib/api";
import PageFallback from "@/components/elements/PageFallback";
import SplitText from "@/components/elements/SplitText";
import ArrowLink from "@/components/elements/ArrowLink";

type Props = { params: Promise<{ slug: string }> };

async function WorkContent({ params }: Props) {
  const { slug } = await params;
  const work = await api.work(slug);
  if (!work) notFound();

  return (
    <article>
      <section className="page-head container">
        <SplitText
          text={work.title}
          as="h1"
          className="display page-head__title"
        />
        <p className="detail__summary">{work.summary}</p>
      </section>

      <div className="container detail__meta mono-label">
        <div>
          <p>Client</p>
          <p>{work.client}</p>
        </div>
        <div>
          <p>Role</p>
          <p>{work.role}</p>
        </div>
        <div>
          <p>Year</p>
          <p>{work.year}</p>
        </div>
        <div>
          <p>Stack</p>
          <p>{work.tags.join(", ")}</p>
        </div>
      </div>

      <div className="container detail__cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={work.cover} alt={work.title} />
      </div>

      <div className="container detail__story">
        {(work.story as { heading: string; body: string }[]).map((s, i) => (
          <section key={i} className="grid detail__block">
            <h2 className="mono-label">
              ({String(i + 1).padStart(2, "0")}) {s.heading}
            </h2>
            <p>{s.body}</p>
          </section>
        ))}
      </div>

      <div className="container detail__back">
        <ArrowLink href="/works">Back to works</ArrowLink>
      </div>
    </article>
  );
}

export default function WorkDetail({ params }: Props) {
  return (
    <Suspense fallback={<PageFallback />}>
      <WorkContent params={params} />
    </Suspense>
  );
}
