"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Field from "@/components/elements/Field";
import { call } from "@/lib/client";
import { Profile } from "@/lib/types";

const lines = (s: string) =>
  s
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

export default function ProfileForm({ initial }: { initial: Profile }) {
  const router = useRouter();
  const [p, setP] = useState(initial);
  const [bio, setBio] = useState(initial.bio.join("\n"));
  const [services, setServices] = useState(initial.services.join("\n"));
  const [keywords, setKeywords] = useState(initial.keywords.join("\n"));
  const [socials, setSocials] = useState(
    initial.socials.map((s) => `${s.label} | ${s.url}`).join("\n"),
  );
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const set = <K extends keyof Profile>(k: K, v: Profile[K]) =>
    setP((x) => ({ ...x, [k]: v }));

  async function save() {
    setBusy(true);
    setMsg("");
    try {
      await call("/profile", "PUT", {
        name: p.name,
        role: p.role,
        tagline: p.tagline,
        location: p.location,
        coords: p.coords,
        timezone: p.timezone,
        email: p.email,
        reel: p.reel,
        statement: p.statement,
        bio: lines(bio),
        services: lines(services),
        keywords: lines(keywords),
        socials: lines(socials).map((l) => {
          const [label, ...rest] = l.split("|");
          return { label: label.trim(), url: rest.join("|").trim() };
        }),
      });
      setMsg("Tersimpan ✓");
      router.refresh();
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="dash-stack">
      <h1 className="display">Profile</h1>

      <div className="dash-grid">
        <Field label="Nama" value={p.name} onChange={(v) => set("name", v)} />
        <Field label="Role" value={p.role} onChange={(v) => set("role", v)} />
        <Field
          label="Tagline"
          value={p.tagline}
          onChange={(v) => set("tagline", v)}
        />
        <Field
          label="Email"
          value={p.email}
          onChange={(v) => set("email", v)}
        />
        <Field
          label="Lokasi"
          value={p.location}
          onChange={(v) => set("location", v)}
        />
        <Field
          label="Koordinat"
          value={p.coords}
          onChange={(v) => set("coords", v)}
        />
        <Field
          label="Timezone"
          value={p.timezone}
          onChange={(v) => set("timezone", v)}
        />
        <Field
          label="Path / URL reel"
          value={p.reel}
          onChange={(v) => set("reel", v)}
        />
      </div>

      <Field
        label="Statement"
        textarea
        rows={3}
        value={p.statement}
        onChange={(v) => set("statement", v)}
      />
      <Field
        label="Bio (satu paragraf per baris)"
        textarea
        rows={4}
        value={bio}
        onChange={setBio}
      />
      <Field
        label="Services (satu per baris)"
        textarea
        rows={4}
        value={services}
        onChange={setServices}
      />
      <Field
        label="Keywords marquee (satu per baris)"
        textarea
        rows={4}
        value={keywords}
        onChange={setKeywords}
      />
      <Field
        label="Socials (Label | URL, satu per baris)"
        textarea
        rows={4}
        value={socials}
        onChange={setSocials}
      />

      {msg && (
        <p className={msg.includes("✓") ? "mono-label" : "dash-error"}>{msg}</p>
      )}
      <div className="dash-actions">
        <button
          className="dash-btn dash-btn--primary"
          disabled={busy}
          onClick={save}
        >
          {busy ? "Menyimpan…" : "Simpan"}
        </button>
      </div>
    </div>
  );
}
