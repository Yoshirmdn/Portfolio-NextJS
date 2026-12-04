import { Suspense } from "react";
import { api } from "@/lib/api";
import ProfileForm from "@/components/fragments/dashboard/ProfileForm";

async function Content() {
  const profile = await api.profile();
  return <ProfileForm initial={profile} />;
}

export default function Page() {
  return (
    <Suspense fallback={<p className="mono-label">Memuat…</p>}>
      <Content />
    </Suspense>
  );
}
