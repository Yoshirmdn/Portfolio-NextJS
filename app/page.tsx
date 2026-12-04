import { Suspense } from "react";
import { api } from "@/lib/api";
import PageFallback from "@/components/elements/PageFallback";
import Preloader from "@/components/fragments/Preloader";
import Hero from "@/components/fragments/Hero";
import Statement from "@/components/fragments/Statement";
import FeaturedWorks from "@/components/fragments/FeaturedWorks";
import BreakSection from "@/components/fragments/BreakSection";

async function HomeContent() {
  const [profile, works, experiments] = await Promise.all([
    api.profile(),
    api.works(4),
    api.experiments(),
  ]);

  return (
    <>
      <Preloader name={profile.name} />
      <Hero profile={profile} />
      <Statement profile={profile} />
      <FeaturedWorks works={works} />
      <BreakSection items={experiments} />
    </>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<PageFallback />}>
      <HomeContent />
    </Suspense>
  );
}
