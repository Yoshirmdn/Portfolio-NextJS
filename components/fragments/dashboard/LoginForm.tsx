"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Field from "@/components/elements/Field";
import { call } from "@/lib/client";

const messages: Record<string, string> = {
  state: "Sesi login Google tidak valid, coba lagi.",
  token: "Gagal menukar token Google.",
  forbidden: "Akun Google ini tidak diizinkan.",
};

export default function LoginForm({ error }: { error?: string }) {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(
    error ? (messages[error] ?? "Login gagal") : "",
  );
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr("");
    try {
      await call("/auth/login", "POST", { username, password });
      router.replace("/dashboard");
      router.refresh();
    } catch (x) {
      setErr((x as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="dash-login">
      <form onSubmit={submit} className="dash-login__box">
        <h1 className="display">Dashboard</h1>

        <a
          href="/api/v1/auth/google"
          className="dash-btn dash-btn--primary dash-btn--block"
        >
          Masuk dengan Google
        </a>
        <p className="mono-label dash-login__or">atau</p>

        <Field label="Username" value={username} onChange={setUsername} />
        <Field
          label="Password"
          type="password"
          value={password}
          onChange={setPassword}
        />

        {err && <p className="dash-error">{err}</p>}

        <button className="dash-btn dash-btn--block" disabled={busy}>
          {busy ? "Memproses…" : "Masuk"}
        </button>
      </form>
    </main>
  );
}
