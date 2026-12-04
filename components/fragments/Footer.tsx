import Marquee from "@/components/elements/Marquee";
import ArrowLink from "@/components/elements/ArrowLink";
import BackToTop from "@/components/elements/BackToTop";
import { Profile } from "@/lib/types";

export default function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="footer">
      <a href={`mailto:${profile.email}`}>
        <Marquee
          items={["Let's talk"]}
          className="display footer__marquee"
          speed={30}
        />
      </a>
      <div className="container footer__grid mono-label">
        <div>
          <p>(Follow)</p>
          <ul>
            {profile.socials.map((s) => (
              <li key={s.label}>
                <ArrowLink href={s.url} external>
                  {s.label}
                </ArrowLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p>(Navigation)</p>
          <ul>
            <li>
              <ArrowLink href="/works">Works</ArrowLink>
            </li>
            <li>
              <ArrowLink href="/break">Break</ArrowLink>
            </li>
            <li>
              <ArrowLink href="/about">About</ArrowLink>
            </li>
          </ul>
        </div>
        <div className="footer__end">
          <BackToTop />
          <p>{profile.location}</p>
          <p>© 2026 All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}
