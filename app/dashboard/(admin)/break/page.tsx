import { Suspense } from "react";
import { api } from "@/lib/api";
import ExperimentsManager from "@/components/fragments/dashboard/ExperimentsManager";

async function Content() {
  const items = await api.experiments();
  return (
    <ExperimentsManager
      initial={items.map((item, order) => ({ ...item, order }))}
    />
  );
}

export default function Page() {
  return (
    <Suspense fallback={<p className="mono-label">Memuat…</p>}>
      <Content />
    </Suspense>
  );
}
