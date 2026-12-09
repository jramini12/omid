import type { Metadata } from "next";
import Link from "next/link";
import { Chrome } from "@/components/Chrome";
import { work } from "@/content/work";

export const metadata: Metadata = {
  title: "Profile",
  description: "Omid means hope in Farsi. Do what you love and give yourself the best chance to win with what is already in front of you.",
};

export default function Profile() {
  const apps = work.filter((w) => w.discipline === "Apps").length;

  return (
    <div className="relative">
      <Chrome fixed={false} />
      <main id="main" className="relative min-h-dvh overflow-hidden">
        <div className="sky" aria-hidden="true" />
        <div className="horizon-glow" aria-hidden="true" />

        <div className="relative z-10 mx-auto grid min-h-dvh max-w-6xl content-center gap-12 px-5 pt-32 pb-28 sm:px-8 sm:py-36 md:grid-cols-[1.1fr_1fr] md:items-end">
          <h1 className="leading-none">
            <span
              lang="fa"
              dir="rtl"
              translate="no"
              className="block font-farsi text-[clamp(120px,22vw,300px)] font-medium leading-[1.1] tracking-normal"
            >
              امید
            </span>
            <span className="mt-2 block text-balance text-[clamp(28px,3.4vw,44px)] font-medium tracking-tight">
              Omid. It means hope.
            </span>
          </h1>

          <div className="max-w-[46ch] space-y-5 text-pretty text-[17px] leading-[1.65] text-bone/85 sm:text-[18px] md:pb-4">
            <p>
              I design and build iPhone apps around one simple idea: do what you love, and give yourself the best
              possible chance to win using what is already in front of you.
            </p>
            <p>
              Everything gets easier the moment you can see yourself doing it. Nobody has all the answers, so every app
              here is built to hand you a real win in the first 60 seconds and let you figure the rest out from there.
            </p>
            <p>
              Right now that is <span className="tabular-nums">{apps}</span> apps live on the App Store, from turning a
              messy camera roll into a post to planning a European away day or cataloguing classic football shirts.
              Photographs and clothing are next.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/all"
                className="inline-flex items-center rounded-full bg-bone px-5 py-2.5 text-[15px] font-medium text-night transition-colors hover:bg-dawn"
              >
                Browse all {apps} apps
              </Link>
              <a
                href="https://www.instagram.com/omid_96a/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-full border border-bone/25 px-5 py-2.5 text-[15px] font-medium text-bone transition-colors hover:border-dawn hover:text-dawn"
              >
                @omid_96a on Instagram<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </div>

        <p className="absolute bottom-0 right-0 z-30 px-5 pt-5 pb-safe text-[13px] text-ash sm:px-8 sm:pt-8 md:px-12">
          Sky by{" "}
          <a
            href="https://unsplash.com/@heycrisso?utm_source=omid&utm_medium=referral"
            target="_blank"
            rel="noreferrer"
            className="underline decoration-ash/40 underline-offset-4 hover:text-bone"
          >
            Chris Galbraith
          </a>
        </p>
      </main>
    </div>
  );
}
