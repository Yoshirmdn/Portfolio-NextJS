import { Suspense } from "react";
import { api } from "@/lib/api";
import WorksManager from "@/components/fragments/dashboard/WorksManager";

async function Content() {
  const works = await api.works();
  return (
    <WorksManager
      initial={works as unknown as Parameters<typeof WorksManager>[0]["initial"]}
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
