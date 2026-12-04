import ScrubText from "@/components/elements/ScrubText";
import Marquee from "@/components/elements/Marquee";
import { Profile } from "@/lib/types";

export default function Statement({ profile }: { profile: Profile }) {
  return (
    <section className="statement">
      <Marquee
        items={profile.keywords}
        className="display statement__marquee"
      />
      <div className="container grid statement__body">
        <span className="mono-label statement__label">(About)</span>
        <ScrubText
          text={profile.statement}
          className="statement__text display"
        />
      </div>
    </section>
  );
}
