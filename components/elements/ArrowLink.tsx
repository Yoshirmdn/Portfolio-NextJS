import Link from "next/link";

type Props = { href: string; children: string; external?: boolean };

export default function ArrowLink({ href, children, external }: Props) {
  const inner = (
    <span className="arrowlink__roll">
      <span>{children} ↗</span>
      <span aria-hidden>{children} ↗</span>
    </span>
  );
  return external ? (
    <a href={href} target="_blank" rel="noreferrer" className="arrowlink">
      {inner}
    </a>
  ) : (
    <Link href={href} className="arrowlink">
      {inner}
    </Link>
  );
}
