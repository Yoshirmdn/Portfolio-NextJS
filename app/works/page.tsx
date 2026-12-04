import { Suspense } from "react";
import { api } from "@/lib/api";
import PageFallback from "@/components/elements/PageFallback";
import SplitText from "@/components/elements/SplitText";
import WorkGrid from "@/components/fragments/WorkGrid";

async function WorksContent() {
  const works = await api.works();
  return (
    <>
      <section className="page-head container">
        <SplitText text="Works" as="h1" className="display page-head__title" />
        <span className="mono-label">({works.length}) Selected projects</span>
      </section>
      <WorkGrid works={works} />
    </>
  );
}

export default function WorksPage() {
  return (
    <Suspense fallback={<PageFallback />}>
      <WorksContent />
    </Suspense>
  );
}
