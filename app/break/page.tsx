import { Suspense } from "react";
import { api } from "@/lib/api";
import PageFallback from "@/components/elements/PageFallback";
import SplitText from "@/components/elements/SplitText";
import BreakSection from "@/components/fragments/BreakSection";

async function BreakContent() {
  const items = await api.experiments();
  return (
    <>
      <section className="page-head container">
        <SplitText text="Break" as="h1" className="display page-head__title" />
        <span className="mono-label">Short, experimental designs</span>
      </section>
      <BreakSection items={items} showLink={false} />
    </>
  );
}

export default function BreakPage() {
  return (
    <Suspense fallback={<PageFallback />}>
      <BreakContent />
    </Suspense>
  );
}
