"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, ViewTransition } from "react";
import type { Work } from "@/content/work";

/** Degrees between neighbouring cards on the cylinder. */
const STEP = 30;
/** Cards further round than this fade out entirely. */
const FADE_FROM = 1.35;
const FADE_TO = 1.9;

type Layout = { w: number; h: number; r: number; depth: number; perspective: number };

function measure(): Layout {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const mobile = vw < 640;
  let w = mobile ? vw * 0.72 : Math.min(vw * 0.46, 780);
  let h = mobile ? w * 1.12 : w * 0.6;
  // Leave comfortable room for the top chrome, quick-jump dock and App Store CTA.
  const maxH = vh * (mobile ? 0.43 : 0.46);
  if (h > maxH) {
    w *= maxH / h;
    h = maxH;
  }
  const r = ((w / 2) / Math.tan(((STEP / 2) * Math.PI) / 180)) * 1.1;
  return { w, h, r, depth: w * 0.1, perspective: w * 2.6 };
}

/** Wrap a position into [-n/2, n/2) so the ring loops forever. */
function wrap(x: number, n: number) {
  return ((((x + n / 2) % n) + n) % n) - n / 2;
}

export function Carousel({ items }: { items: Work[] }) {
  const n = items.length;
  const sceneRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLLIElement | null)[]>([]);
  const pos = useRef(0); // current rotation, in cards
  const target = useRef(0);
  const layout = useRef<Layout | null>(null);
  const raf = useRef(0);
  const reduced = useRef(false);
  const drag = useRef<{ x: number; start: number; moved: boolean; lastX: number; lastT: number; v: number } | null>(null);
  const suppressClick = useRef(false);
  const wheel = useRef({ acc: 0, lock: 0 });

  const [active, setActive] = useState(0);
  const ringRef = useRef<HTMLUListElement>(null);
  const activeRef = useRef(0);

  const paint = useCallback(() => {
    const L = layout.current;
    if (!L) return;
    const p = pos.current;
    cardRefs.current.forEach((el, i) => {
      if (!el) return;
      const off = wrap(i - p, n);
      const a = Math.abs(off);
      const fade = a <= FADE_FROM ? 1 : a >= FADE_TO ? 0 : 1 - (a - FADE_FROM) / (FADE_TO - FADE_FROM);
      el.style.transform = `translate(-50%, -50%) rotateY(${off * -STEP}deg) translateZ(${-L.r}px)`;
      el.style.opacity = String(fade);
      el.style.visibility = fade === 0 ? "hidden" : "visible";
      el.style.setProperty("--dim", String(Math.min(a, 1)));
      el.style.zIndex = String(100 - Math.round(a * 10));
    });
    sceneRef.current?.style.setProperty("--floor-x", `${-p * 140}px`);
    const nearest = ((Math.round(p) % n) + n) % n;
    if (nearest !== activeRef.current) {
      activeRef.current = nearest;
      setActive(nearest);
    }
  }, [n]);

  // The animation loop lives in a ref so it can reschedule itself.
  const tick = useRef<() => void>(() => {});
  useEffect(() => {
    tick.current = () => {
      const d = target.current - pos.current;
      if (!drag.current) {
        if (reduced.current || Math.abs(d) < 0.0005) pos.current = target.current;
        else pos.current += d * 0.12;
      }
      paint();
      raf.current =
        drag.current || pos.current !== target.current ? requestAnimationFrame(() => tick.current()) : 0;
    };
  }, [paint]);

  const run = useCallback(() => {
    if (!raf.current) raf.current = requestAnimationFrame(() => tick.current());
  }, []);

  const goTo = useCallback(
    (i: number) => {
      target.current = Math.round(target.current) + wrap(i - target.current, n);
      target.current = Math.round(target.current);
      run();
    },
    [n, run],
  );
  const step = useCallback(
    (dir: 1 | -1) => {
      target.current = Math.round(target.current) + dir;
      run();
    },
    [run],
  );

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.current = mq.matches;
    const onMq = () => (reduced.current = mq.matches);
    mq.addEventListener("change", onMq);

    // Support direct Instagram deep-links such as /?app=away-day
    const param = new URLSearchParams(window.location.search).get("app");
    if (param) {
      const idx = items.findIndex((item) => item.slug === param);
      if (idx >= 0) {
        pos.current = idx;
        target.current = idx;
      }
    }

    const apply = () => {
      const L = measure();
      layout.current = L;
      const s = sceneRef.current;
      if (s) {
        s.style.setProperty("--card-w", `${L.w}px`);
        s.style.setProperty("--card-h", `${L.h}px`);
        s.style.setProperty("--ring-z", `${L.r - L.depth}px`);
        s.style.setProperty("--perspective", `${L.perspective}px`);
      }
      requestAnimationFrame(() => {
        paint();
        sceneRef.current?.setAttribute("data-ready", "");
      });
    };
    apply();
    window.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("resize", apply);
      mq.removeEventListener("change", onMq);
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    };
  }, [items, paint]);

  // Wheel and trackpad: one card per gesture.
  useEffect(() => {
    const s = sceneRef.current;
    if (!s) return;
    const onWheel = (e: WheelEvent) => {
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      e.preventDefault();
      const now = performance.now();
      if (now < wheel.current.lock) return;
      wheel.current.acc += delta;
      if (Math.abs(wheel.current.acc) > 40) {
        step(wheel.current.acc > 0 ? 1 : -1);
        wheel.current.acc = 0;
        wheel.current.lock = now + 420;
      }
    };
    s.addEventListener("wheel", onWheel, { passive: false });
    return () => s.removeEventListener("wheel", onWheel);
  }, [step]);

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    suppressClick.current = false;
    drag.current = { x: e.clientX, start: pos.current, moved: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
    target.current = pos.current;
    run();
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    const L = layout.current;
    if (!d || !L) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    }
    if (!d.moved) return;
    const dt = Math.max(1, e.timeStamp - d.lastT);
    d.v = (e.clientX - d.lastX) / dt;
    d.lastX = e.clientX;
    d.lastT = e.timeStamp;
    pos.current = d.start - dx / (L.w * 0.9);
    target.current = pos.current;
  };
  const endDrag = () => {
    const d = drag.current;
    const L = layout.current;
    drag.current = null;
    if (!d || !L) return;
    if (d.moved) {
      suppressClick.current = true;
      const fling = (-d.v * 220) / (L.w * 0.9);
      target.current = Math.round(pos.current + Math.max(-2, Math.min(2, fling)));
    } else {
      target.current = Math.round(pos.current);
    }
    run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const current = items[active];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured apps by Omid"
      className="absolute inset-0"
      onKeyDown={onKeyDown}
    >
      <div
        ref={sceneRef}
        className="absolute inset-0 cursor-grab touch-pan-y select-none opacity-0 transition-opacity duration-500 data-ready:opacity-100 active:cursor-grabbing"
        style={{ perspective: "var(--perspective, 1200px)" }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="sky" aria-hidden="true" />
        <div className="horizon-glow" aria-hidden="true" />
        <div className="floor" aria-hidden="true" />

        <ul
          ref={ringRef}
          className="absolute left-1/2 top-[38%] sm:top-[39%]"
          style={{ transformStyle: "preserve-3d", transform: "translateZ(var(--ring-z, 0px))" }}
        >
          {items.map((w, i) => (
            <li
              key={w.slug}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              className="absolute left-0 top-0"
              style={{ width: "var(--card-w, 46vw)", height: "var(--card-h, 28vw)", backfaceVisibility: "hidden" }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${w.title}, ${i + 1} of ${n}`}
            >
              <Link
                href={`/work/${w.slug}`}
                draggable={false}
                onFocus={() => goTo(i)}
                onClick={(e) => {
                  if (suppressClick.current) {
                    suppressClick.current = false;
                    e.preventDefault();
                    return;
                  }
                  if (i !== activeRef.current) {
                    e.preventDefault();
                    goTo(i);
                  }
                }}
                className="group relative block h-full w-full overflow-hidden rounded-[clamp(18px,2.2vw,30px)] bg-neutral-900 outline-offset-8"
              >
                {/* Only the front card shares names with the project page, so it alone morphs. */}
                <Shared name={i === active ? `cover-${w.slug}` : undefined}>
                  <span className="absolute inset-0 block">
                    <Image
                      src={w.cover}
                      alt=""
                      fill
                      draggable={false}
                      sizes="(max-width: 640px) 80vw, 780px"
                      priority={i < 2 || i === n - 1}
                      className={`object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.03] ${w.coverPosition ?? "object-center"}`}
                    />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15"
                    />
                  </span>
                </Shared>
                {w.mark && (
                  <span className="absolute left-1/2 top-[43%] block w-[25%] max-w-[164px] -translate-x-1/2 -translate-y-1/2">
                    <Shared name={i === active ? `mark-${w.slug}` : undefined}>
                      <Image
                        src={w.mark}
                        alt=""
                        width={240}
                        height={240}
                        draggable={false}
                        className="block w-full rounded-[22.5%] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]"
                      />
                    </Shared>
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-[clamp(16px,2.2vw,28px)]">
                  <Shared name={i === active ? `title-${w.slug}` : undefined}>
                    <span translate="no" className="text-[clamp(22px,2.4vw,38px)] leading-none font-medium tracking-tight">
                      {w.title}
                    </span>
                  </Shared>
                  <span className="hidden text-[14px] text-bone/75 md:block">{w.category ?? w.discipline}</span>
                </span>
                {/* Side cards sink into the dark. */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-black transition-opacity"
                  style={{ opacity: "calc(var(--dim, 0) * 0.55)" }}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Active app hook, direct App Store CTA, and 1-tap icon dock */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[13%] z-20 flex flex-col items-center gap-3.5 px-5 text-center sm:bottom-[10%] sm:gap-4">
        <p className="max-w-[34ch] text-pretty text-[15px] leading-snug text-bone/85 sm:text-[16px]">
          {current.line}
        </p>

        <div className="pointer-events-auto flex flex-wrap items-center justify-center gap-2.5">
          {current.appStore && (
            <a
              href={current.appStore}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-bone px-5 py-2.5 text-[14px] font-medium text-night transition-colors hover:bg-dawn"
            >
              <span>Get on App Store</span>
              <ArrowUpRight />
              <span className="sr-only">
                {` — ${current.title} (opens in a new tab)`}
              </span>
            </a>
          )}
          <Link
            href={`/work/${current.slug}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-bone/25 bg-black/55 px-4 py-2.5 text-[14px] font-medium text-bone backdrop-blur-md transition-colors hover:border-dawn hover:text-dawn"
          >
            <span>Details</span>
          </Link>
        </div>

        <nav
          aria-label="Jump to an app"
          className="pointer-events-auto mt-0.5 flex max-w-full items-center gap-1.5 overflow-x-auto rounded-full border border-bone/12 bg-black/55 px-2.5 py-2 backdrop-blur-md sm:gap-2 sm:px-3"
        >
          {items.map((w, i) => {
            const isCurrent = i === active;
            return (
              <button
                key={w.slug}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${w.title}`}
                aria-pressed={isCurrent}
                className={`relative shrink-0 rounded-[24%] p-0.5 transition-transform duration-200 ${
                  isCurrent
                    ? "scale-110 ring-2 ring-dawn"
                    : "opacity-55 hover:opacity-95"
                }`}
              >
                {w.mark && (
                  <Image
                    src={w.mark}
                    alt=""
                    width={32}
                    height={32}
                    className="block size-7 rounded-[22.5%] sm:size-8"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="absolute bottom-0 right-0 z-30 flex items-center gap-3 px-5 pt-5 pb-safe text-[15px] sm:gap-4 sm:px-8 sm:pt-8 md:px-12">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous app"
          className="grid size-9 place-items-center rounded-full border border-bone/25 transition-colors hover:border-bone/70"
        >
          <Chevron dir="left" />
        </button>
        <span className="tabular-nums text-[14px] text-bone/80" aria-hidden="true">
          {active + 1}/{n}
        </span>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next app"
          className="grid size-9 place-items-center rounded-full border border-bone/25 transition-colors hover:border-bone/70"
        >
          <Chevron dir="right" />
        </button>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {current.title}: {current.line} ({active + 1} of {n})
      </p>
    </section>
  );
}

function Shared({ name, children }: { name?: string; children: React.ReactNode }) {
  if (!name) return children;
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className={dir === "left" ? "rotate-180" : ""}>
      <path d="M4 2l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowUpRight() {
  return (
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
  );
}
