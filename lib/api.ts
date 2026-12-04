import { Experiment, Profile, Work } from "./types";

const BASE = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

async function get<T>(path: string): Promise<T | null> {
  const res = await fetch(`${BASE}/api/v1${path}`, { cache: "no-store" });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`API /api/v1${path} → ${res.status}`);
  const json = await res.json();
  return json.data as T;
}

export const api = {
  profile: () => get<Profile>("/profile") as Promise<Profile>,
  works: (limit?: number) =>
    get<Work[]>(`/works${limit ? `?limit=${limit}` : ""}`) as Promise<Work[]>,
  work: (slug: string) => get<Work>(`/works/${slug}`),
  experiments: () => get<Experiment[]>("/break") as Promise<Experiment[]>,
};
