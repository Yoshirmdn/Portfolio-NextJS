import { Profile } from "@/lib/types";

export const profile: Profile = {
  name: "Rio Ragil Ramdani",
  role: "Creative Developer",
  tagline: "Frontend & fullstack developer",
  location: "Bandung, ID",
  coords: "6.9175° S, 107.6191° E",
  timezone: "Asia/Jakarta",
  email: "hello@example.com",
  // reel: "/reel.mp4",
  reel: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  statement:
    "Membangun antarmuka yang punya karakter. Tipografi besar, gerak yang disengaja, dan kode yang rapi di baliknya.",
  bio: [
    "Aku developer frontend dan fullstack yang bekerja independen dengan klien dan proyek pribadi.",
    "Fokusku di web yang terasa seperti editorial: grid yang tegas, motion yang bermakna, dan performa yang tetap ringan.",
  ],
  services: [
    "Web Development",
    "Creative Frontend",
    "3D on the Web",
    "API & Backend",
  ],
  keywords: ["Purposeful", "Kinetic", "Editorial", "Precise"],
  socials: [
    { label: "Instagram", url: "https://instagram.com/" },
    { label: "LinkedIn", url: "https://linkedin.com/" },
    { label: "GitHub", url: "https://github.com/" },
    { label: "Email", url: "mailto:hello@example.com" },
  ],
};
