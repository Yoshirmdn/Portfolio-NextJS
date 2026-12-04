export const motion = {
  ease: { out: "expo.out", inOut: "power4.inOut", soft: "power3.out" },
  duration: { fast: 0.4, base: 0.9, slow: 1.4 },
  stagger: { chars: 0.025, words: 0.08 },
  delay: { afterPreloader: 2.3 },
  preloader: { count: 1.7 },
  scroll: { duration: 1.2, smoothWheel: true },
  marquee: { speed: 35 },
} as const;
