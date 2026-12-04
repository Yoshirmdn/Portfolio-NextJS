"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Field from "@/components/elements/Field";
import { call } from "@/lib/client";
import { Work } from "@/lib/types";

type Row = Work & { id: string; order: number };

const blank = (): Row => ({
  id: "",
  slug: "",
  title: "",
  category: "",
  year: String(new Date().getFullYear()),
  client: "",
  role: "",
  cover: "",
  summary: "",
  tags: [],
  story: [],
  order: 0,
});

export default function WorksManager({ initial }: { initial: Row[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<string | null>(null); // slug asli, atau "new"
  const [form, setForm] = useState<Row>(blank());
  const [tagsText, setTagsText] = useState("");
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const set = <K extends keyof Row>(k: K, v: Row[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  function open(w?: Row) {
    const next = w ? { ...w } : blank();
    setForm(next);
    setTagsText(next.tags.join(", "));
    setEditing(w ? w.slug : "new");
    setMsg("");
  }

  async function save() {
    setBusy(true);
    setMsg("");
    const payload = {
      slug: form.slug.trim(),
      title: form.title,
      category: form.category,
      year: form.year,
      client: form.client,
      role: form.role,
      cover: form.cover,
      summary: form.summary,
      tags: tagsText
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean),
      story: form.story,
      order: Number(form.order) || 0,
    };
    try {
      if (editing === "new") await call("/works", "POST", payload);
      else await call(`/works/${editing}`, "PUT", payload);
      setEditing(null);
      router.refresh();
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(slug: string) {
    if (!confirm(`Hapus "${slug}"?`)) return;
    await call(`/works/${slug}`, "DELETE");
    router.refresh();
  }

  if (editing) {
    return (
      <div className="dash-stack">
        <h1 className="display">
          {editing === "new" ? "Work baru" : "Edit work"}
        </h1>

        <div className="dash-grid">
          <Field
            label="Judul"
            value={form.title}
            onChange={(v) => set("title", v)}
          />
          <Field
            label="Slug"
            value={form.slug}
            onChange={(v) => set("slug", v)}
            placeholder="contoh: archvault"
          />
          <Field
            label="Kategori"
            value={form.category}
            onChange={(v) => set("category", v)}
          />
          <Field
            label="Tahun"
            value={form.year}
            onChange={(v) => set("year", v)}
          />
          <Field
            label="Klien"
            value={form.client}
            onChange={(v) => set("client", v)}
          />
          <Field
            label="Peran"
            value={form.role}
            onChange={(v) => set("role", v)}
          />
          <Field
            label="URL Cover"
            value={form.cover}
            onChange={(v) => set("cover", v)}
          />
          <Field
            label="Urutan"
            type="number"
            value={String(form.order)}
            onChange={(v) => set("order", Number(v))}
          />
        </div>

        <Field
          label="Ringkasan"
          textarea
          rows={3}
          value={form.summary}
          onChange={(v) => set("summary", v)}
        />
        <Field
          label="Tags (pisahkan koma)"
          value={tagsText}
          onChange={setTagsText}
        />

        <div className="dash-stack">
          <p className="mono-label">Cerita (story)</p>
          {form.story.map((s, i) => (
            <div key={i} className="dash-card">
              <Field
                label={`Heading ${i + 1}`}
                value={s.heading}
                onChange={(v) =>
                  set(
                    "story",
                    form.story.map((x, j) =>
                      j === i ? { ...x, heading: v } : x,
                    ),
                  )
                }
              />
              <Field
                label="Isi"
                textarea
                value={s.body}
                onChange={(v) =>
                  set(
                    "story",
                    form.story.map((x, j) => (j === i ? { ...x, body: v } : x)),
                  )
                }
              />
              <button
                className="dash-btn dash-btn--danger"
                onClick={() =>
                  set(
                    "story",
                    form.story.filter((_, j) => j !== i),
                  )
                }
              >
                Hapus blok
              </button>
            </div>
          ))}
          <button
            className="dash-btn"
            onClick={() =>
              set("story", [...form.story, { heading: "", body: "" }])
            }
          >
            + Tambah blok
          </button>
        </div>

        {msg && <p className="dash-error">{msg}</p>}
        <div className="dash-actions">
          <button
            className="dash-btn dash-btn--primary"
            disabled={busy}
            onClick={save}
          >
            {busy ? "Menyimpan…" : "Simpan"}
          </button>
          <button className="dash-btn" onClick={() => setEditing(null)}>
            Batal
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="dash-stack">
      <div className="dash-head">
        <h1 className="display">Works</h1>
        <button className="dash-btn dash-btn--primary" onClick={() => open()}>
          + Baru
        </button>
      </div>

      <ul className="dash-list">
        {initial.map((w) => (
          <li key={w.id} className="dash-list__row">
            <div>
              <strong>{w.title}</strong>
              <p className="mono-label">
                {w.category} · {w.year} · /{w.slug}
              </p>
            </div>
            <div className="dash-actions">
              <button className="dash-btn" onClick={() => open(w)}>
                Edit
              </button>
              <button
                className="dash-btn dash-btn--danger"
                onClick={() => remove(w.slug)}
              >
                Hapus
              </button>
            </div>
          </li>
        ))}
        {initial.length === 0 && (
          <li className="mono-label">Belum ada data.</li>
        )}
      </ul>
    </div>
  );
}
