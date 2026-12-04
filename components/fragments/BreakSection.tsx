import Marquee from "@/components/elements/Marquee";
import ArrowLink from "@/components/elements/ArrowLink";
import { Experiment } from "@/lib/types";

type Props = { items: Experiment[]; showLink?: boolean };

export default function BreakSection({ items, showLink = true }: Props) {
  return (
    <section className="break">
      <Marquee
        items={["Break", "Short experimental designs", "Small scale visual"]}
        className="display break__marquee"
        speed={25}
      />
      <ul className="container break__list">
        {items.map((e, i) => (
          <li key={e.id} className="break__row">
            <span className="mono-label">{String(i + 1).padStart(2, "0")}</span>
            <span className="display break__title">{e.title}</span>
            <span className="mono-label">{e.tool}</span>
            <span className="mono-label">{e.year}</span>
            <img className="break__thumb" src={e.cover} alt="" />
          </li>
        ))}
      </ul>
      {showLink && (
        <div className="container break__more">
          <ArrowLink href="/break">See all experiments</ArrowLink>
        </div>
      )}
    </section>
  );
}
