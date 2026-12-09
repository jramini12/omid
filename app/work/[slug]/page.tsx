import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { Chrome } from "@/components/Chrome";
import { getWork, work } from "@/content/work";

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const w = getWork((await params).slug);
  return w
    ? {
        title: w.title,
        description: w.line,
        openGraph: {
          title: `${w.title} · Omid`,
          description: w.line,
          images: [{ url: w.cover }],
        },
      }
    : {};
}

export default async function WorkPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const w = getWork(slug);
  if (!w) notFound();

  const i = work.indexOf(w);
  const next = work[(i + 1) % work.length];

  return (
    <div className="relative">
      <Chrome fixed={false} />
      <main id="main">
        <ViewTransition name={`cover-${w.slug}`} share="morph" default="none">
          <div className="relative h-[68svh] min-h-[380px] overflow-hidden">
            <Image
              src={w.cover}
              alt=""
              fill
              priority
              sizes="100vw"
              className={`object-cover ${w.coverPosition ?? "object-center"}`}
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/15 to-black" />
          </div>
        </ViewTransition>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[68svh] min-h-[380px]">
          {w.mark && (
            <ViewTransition name={`mark-${w.slug}`} share="morph" default="none">
              <Image
                src={w.mark}
                alt={`${w.title} app icon`}
                width={320}
                height={320}
                priority
                className="absolute left-1/2 top-1/2 w-[clamp(108px,16vw,196px)] -translate-x-1/2 -translate-y-1/2 rounded-[22.5%] shadow-[0_40px_80px_-24px_rgb(0_0_0/0.85)]"
              />
            </ViewTransition>
          )}
        </div>

        <article className="relative mx-auto -mt-[clamp(40px,8vw,104px)] max-w-5xl px-5 pb-24 sm:px-8">
          <ViewTransition name={`title-${w.slug}`} share="morph" default="none">
            <h1
              translate="no"
              className="w-fit text-balance text-[clamp(48px,10.5vw,144px)] leading-[0.92] font-medium tracking-[-0.045em]"
            >
              {w.title}
            </h1>
          </ViewTransition>
          <p className="mt-5 max-w-[30ch] text-balance text-[clamp(21px,2.5vw,32px)] leading-tight tracking-tight text-bone/85">
            {w.line}
          </p>

          {(w.appStore || w.site) && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {w.appStore && (
                <a
                  href={w.appStore}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-bone px-5 py-3 text-[15px] font-medium text-night transition-colors hover:bg-dawn"
                >
                  <span>Download on the App Store</span>
                  <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
                    <path
                      d="M3.25 8.75L8.75 3.25M4.5 3.25H8.75V7.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
              {w.site && (
                <a
                  href={w.site.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-bone/25 px-5 py-3 text-[15px] font-medium text-bone transition-colors hover:border-dawn hover:text-dawn"
                >
                  <span>{w.site.label}</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          )}

          <div className="mt-14 grid gap-12 md:grid-cols-[1fr_16rem]">
            <div className="max-w-[62ch] space-y-8">
              <p className="text-pretty text-[18px] leading-[1.6] text-bone/80">{w.summary}</p>
              <ul className="divide-y divide-bone/10 border-y border-bone/10">
                {w.highlights.map((h) => (
                  <li key={h} className="py-3.5 text-[17px]">
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <dl className="space-y-5 text-[15px]">
              <div>
                <dt className="text-ash">Category</dt>
                <dd>{w.category ?? w.discipline}</dd>
              </div>
              {w.platforms && (
                <div>
                  <dt className="text-ash">Runs on</dt>
                  <dd>{w.platforms}</dd>
                </div>
              )}
              <div>
                <dt className="text-ash">Year</dt>
                <dd className="tabular-nums">{w.year}</dd>
              </div>
              {w.coverCredit && (
                <div>
                  <dt className="text-ash">Cover photo</dt>
                  <dd>
                    <a
                      href={`https://unsplash.com/@${w.coverCredit.username}?utm_source=omid&utm_medium=referral`}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-bone/30 underline-offset-4 hover:decoration-bone"
                    >
                      {w.coverCredit.name}
                    </a>{" "}
                    on Unsplash
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <nav aria-label="Next app" className="mt-24 mb-16">
            <Link href={`/work/${next.slug}`} className="group block">
              <span className="text-[15px] text-ash">Next</span>
              <ViewTransition name={`cover-${next.slug}`} share="morph" default="none">
                <span className="relative mt-4 block h-[clamp(220px,36vw,400px)] overflow-hidden rounded-[clamp(18px,2.2vw,30px)]">
                  <Image
                    src={next.cover}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 1024px"
                    className={`object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03] ${next.coverPosition ?? "object-center"}`}
                  />
                  <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/20" />
                </span>
              </ViewTransition>
              <span className="relative -mt-[clamp(72px,9vw,118px)] flex items-end justify-between gap-6 px-[clamp(16px,2.4vw,32px)] pb-[clamp(16px,2.4vw,32px)]">
                <ViewTransition name={`title-${next.slug}`} share="morph" default="none">
                  <span translate="no" className="block w-fit text-[clamp(36px,7vw,92px)] leading-[0.92] font-medium tracking-[-0.04em]">
                    {next.title}
                  </span>
                </ViewTransition>
                {next.mark && (
                  <ViewTransition name={`mark-${next.slug}`} share="morph" default="none">
                    <Image
                      src={next.mark}
                      alt=""
                      width={160}
                      height={160}
                      className="w-[clamp(52px,6vw,80px)] rounded-[22.5%] shadow-[0_20px_40px_-16px_rgb(0_0_0/0.8)]"
                    />
                  </ViewTransition>
                )}
              </span>
            </Link>
          </nav>
        </article>
      </main>
    </div>
  );
}
