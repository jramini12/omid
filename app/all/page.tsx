import type { Metadata } from "next";
import { Chrome } from "@/components/Chrome";
import { IndexList } from "@/components/IndexList";
import { disciplines, work } from "@/content/work";

export const metadata: Metadata = {
  title: "All apps",
  description: "All 7 iPhone apps built by Omid, live on the App Store.",
};

export default function IndexPage() {
  const groups = disciplines.map((d) => ({
    discipline: d,
    items: work.filter((w) => w.discipline === d),
  }));

  return (
    <div className="relative">
      <Chrome fixed={false} />
      <main id="main" className="relative min-h-dvh overflow-hidden px-5 pb-32 pt-28 sm:px-8 sm:pt-36 md:px-12">
        <div className="horizon-glow !top-[96%] opacity-55" aria-hidden="true" />
        <IndexList groups={groups} />
      </main>
    </div>
  );
}
