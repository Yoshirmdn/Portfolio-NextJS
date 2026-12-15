export const motion = {
  ease: { out: "expo.out", inOut: "power4.inOut", soft: "power3.out" },
  duration: { fast: 0.4, base: 0.9, slow: 1.4 },
  stagger: { chars: 0.025, words: 0.08, rows: 0.12 },
  preloader: { count: 1.9 },
  scroll: { duration: 1.2, smoothWheel: true },
  marquee: { speed: 35, boost: 0.25, maxBoost: 6 },
} as const;
