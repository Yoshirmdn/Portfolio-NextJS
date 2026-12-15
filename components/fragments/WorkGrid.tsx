import Link from "next/link";
import Reveal from "@/components/elements/Reveal";
import { Work } from "@/lib/types";

const spans = ["span-7", "span-5 offset", "span-5", "span-7 offset"];

export default function WorkGrid({ works }: { works: Work[] }) {
  return (
    <div className="container grid workgrid">
      {works.map((w, i) => (
        <Link
          key={w.slug}
          href={`/works/${w.slug}`}
          className={`workgrid__item ${spans[i % spans.length]}`}
          data-cursor="View"
        >
          <Reveal variant="image" className="workgrid__img">
            <img src={w.cover} alt={w.title} />
          </Reveal>
          <Reveal className="workgrid__meta mono-label" delay={0.15}>
            <span>
              {String(i + 1).padStart(2, "0")} {w.title}
            </span>
            <span>{w.category}</span>
          </Reveal>
        </Link>
      ))}
    </div>
  );
}
