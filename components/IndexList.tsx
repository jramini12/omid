import Image from "next/image";
import Link from "next/link";
import type { Discipline, Work } from "@/content/work";

const comingSoon: Record<Discipline, string> = {
  Apps: "More apps on the way.",
  Photography: "The first photographs are being edited.",
  Apparel: "T-shirts and prints are in the sketchbook.",
};

export function IndexList({ groups }: { groups: { discipline: Discipline; items: Work[] }[] }) {
  const appsGroup = groups.find((g) => g.discipline === "Apps");
  const otherGroups = groups.filter((g) => g.discipline !== "Apps");

  return (
    <div className="relative z-10 mx-auto max-w-3xl space-y-16">
      <header className="space-y-3">
        <p className="text-[13px] uppercase tracking-[0.14em] text-dawn">Built by Omid</p>
        <h1 className="text-balance text-[clamp(34px,6vw,60px)] font-medium leading-[1.02] tracking-[-0.035em]">
          All {appsGroup?.items.length ?? 0} apps, live on the App Store.
        </h1>
        <p className="max-w-[48ch] text-pretty text-[16px] leading-relaxed text-bone/70 sm:text-[17px]">
          Small tools built to help you start in 60 seconds using what is already in front of you. Tap any app to
          download straight away or read the story behind it.
        </p>
      </header>

      {appsGroup && (
        <section aria-labelledby="g-Apps">
          <h2 id="g-Apps" className="sr-only">
            Apps ({appsGroup.items.length})
          </h2>
          <ul className="divide-y divide-bone/12 border-y border-bone/12">
            {appsGroup.items.map((w) => (
              <li
                key={w.slug}
                className="group flex flex-col gap-4 py-5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              >
                <Link
                  href={`/work/${w.slug}`}
                  className="flex min-w-0 flex-1 items-center gap-4 rounded-xl focus-visible:outline-offset-4"
                >
                  {w.mark && (
                    <Image
                      src={w.mark}
                      alt=""
                      width={56}
                      height={56}
                      className="size-13 shrink-0 rounded-[22.5%] shadow-[0_12px_28px_-12px_rgb(0_0_0/0.8)] transition-transform duration-300 group-hover:scale-[1.04] sm:size-14"
                    />
                  )}
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <span
                        translate="no"
                        className="text-[20px] font-medium tracking-tight text-bone transition-colors group-hover:text-dawn sm:text-[22px]"
                      >
                        {w.title}
                      </span>
                      {w.category && <span className="text-[13px] text-ash">{w.category}</span>}
                    </div>
                    <p className="mt-0.5 text-[15px] leading-snug text-bone/75">{w.line}</p>
                  </div>
                </Link>

                <div className="flex shrink-0 items-center gap-2.5 pl-[4.25rem] sm:pl-0">
                  {w.appStore && (
                    <a
                      href={w.appStore}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-bone px-4 py-2 text-[13px] font-medium text-night transition-colors hover:bg-dawn"
                    >
                      <span>App Store</span>
                      <svg width="11" height="11" viewBox="0 0 12 12" aria-hidden="true">
                        <path
                          d="M3.25 8.75L8.75 3.25M4.5 3.25H8.75V7.5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="sr-only">{` — download ${w.title} (opens in a new tab)`}</span>
                    </a>
                  )}
                  <Link
                    href={`/work/${w.slug}`}
                    className="inline-flex items-center rounded-full border border-bone/20 px-3.5 py-2 text-[13px] text-bone/80 transition-colors hover:border-bone/60 hover:text-bone"
                  >
                    Details
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="grid gap-8 border-t border-bone/10 pt-10 sm:grid-cols-2">
        {otherGroups.map(({ discipline }) => (
          <section key={discipline} aria-labelledby={`g-${discipline}`} className="space-y-1.5">
            <h2 id={`g-${discipline}`} className="text-[14px] font-medium text-ash">
              {discipline}
            </h2>
            <p className="text-[16px] leading-relaxed text-bone/65">{comingSoon[discipline]}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
