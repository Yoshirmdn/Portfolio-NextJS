export type Social = { label: string; url: string };

export type Profile = {
  name: string;
  role: string;
  tagline: string;
  location: string;
  coords: string;
  timezone: string;
  email: string;
  reel: string;
  statement: string;
  bio: string[];
  services: string[];
  keywords: string[];
  socials: Social[];
};

export type Work = {
  slug: string;
  title: string;
  category: string;
  year: string;
  client: string;
  role: string;
  cover: string;
  summary: string;
  tags: string[];
  story: { heading: string; body: string }[];
};

export type Experiment = {
  id: string;
  title: string;
  year: string;
  tool: string;
  cover: string;
};
