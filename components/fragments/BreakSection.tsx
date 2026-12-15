import Marquee from "@/components/elements/Marquee";
import ArrowLink from "@/components/elements/ArrowLink";
import Reveal from "@/components/elements/Reveal";
import BreakSlider from "@/components/fragments/BreakSlider";
import { Experiment } from "@/lib/types";

type Props = {
  items: Experiment[];
  showLink?: boolean;
  variant?: "slider" | "list";
};

export default function BreakSection({
  items,
  showLink = true,
  variant,
}: Props) {
  const mode = variant ?? (showLink ? "slider" : "list");
  return (
    <section className="break">
      <Marquee
        items={["Break", "Short experimental designs", "Small scale visual"]}
        className="display break__marquee"
        speed={25}
        reverse
      />

      <Reveal className="container break__tagline mono-label">
        <span>Precisely refined selection / Focused visual showcase</span>
        <span>({String(items.length).padStart(2, "0")})</span>
      </Reveal>

      {mode === "slider" ? (
        <BreakSlider items={items} />
      ) : (
        <ul className="container break__list">
          {items.map((e, i) => (
            <li key={e.id} className="break__row">
              <span className="mono-label">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="display break__title">{e.title}</span>
              <span className="mono-label">{e.tool}</span>
              <span className="mono-label">{e.year}</span>
              <img className="break__thumb" src={e.cover} alt="" />
            </li>
          ))}
        </ul>
      )}

      {showLink && (
        <div className="container break__more">
          <ArrowLink href="/break">See all experiments</ArrowLink>
        </div>
      )}
    </section>
  );
}
