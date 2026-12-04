"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Field from "@/components/elements/Field";
import { call } from "@/lib/client";
import { Experiment } from "@/lib/types";

type Row = Experiment & { order: number };
const blank = (): Row => ({
  id: "",
  title: "",
  year: String(new Date().getFullYear()),
  tool: "",
  cover: "",
  order: 0,
});

export default function ExperimentsManager({ initial }: { initial: Row[] }) {
  const router = useRouter();
  const [editing, setEditing] = useState<string | null>(null); // id, atau "new"
  const [form, setForm] = useState<Row>(blank());
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const set = <K extends keyof Row>(k: K, v: Row[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  function open(e?: Row) {
    setForm(e ? { ...e } : blank());
    setEditing(e ? e.id : "new");
    setMsg("");
  }

  async function save() {
    setBusy(true);
    setMsg("");
    const payload = {
      title: form.title,
      year: form.year,
      tool: form.tool,
      cover: form.cover,
      order: Number(form.order) || 0,
    };
    try {
      if (editing === "new") await call("/break", "POST", payload);
      else await call(`/break/${editing}`, "PUT", payload);
      setEditing(null);
      router.refresh();
    } catch (e) {
      setMsg((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Hapus eksperimen ini?")) return;
    await call(`/break/${id}`, "DELETE");
    router.refresh();
  }

  if (editing) {
    return (
      <div className="dash-stack">
        <h1 className="display">
          {editing === "new" ? "Eksperimen baru" : "Edit eksperimen"}
        </h1>
        <div className="dash-grid">
          <Field
            label="Judul"
            value={form.title}
            onChange={(v) => set("title", v)}
          />
          <Field
            label="Tahun"
            value={form.year}
            onChange={(v) => set("year", v)}
          />
          <Field
            label="Tool"
            value={form.tool}
            onChange={(v) => set("tool", v)}
          />
          <Field
            label="Urutan"
            type="number"
            value={String(form.order)}
            onChange={(v) => set("order", Number(v))}
          />
        </div>
        <Field
          label="URL Cover"
          value={form.cover}
          onChange={(v) => set("cover", v)}
        />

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
        <h1 className="display">Break</h1>
        <button className="dash-btn dash-btn--primary" onClick={() => open()}>
          + Baru
        </button>
      </div>
      <ul className="dash-list">
        {initial.map((e) => (
          <li key={e.id} className="dash-list__row">
            <div>
              <strong>{e.title}</strong>
              <p className="mono-label">
                {e.tool} · {e.year}
              </p>
            </div>
            <div className="dash-actions">
              <button className="dash-btn" onClick={() => open(e)}>
                Edit
              </button>
              <button
                className="dash-btn dash-btn--danger"
                onClick={() => remove(e.id)}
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
