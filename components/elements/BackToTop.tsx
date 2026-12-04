"use client";

export default function BackToTop() {
  return (
    <button
      className="arrowlink"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
    >
      <span className="arrowlink__roll">
        <span>Back to top ↑</span>
        <span aria-hidden>Back to top ↑</span>
      </span>
    </button>
  );
}
