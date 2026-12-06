"use client";

import { animate, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FEATURE_POOL, SOURCE_BUBBLES } from "@/lib/content";
import { EASE, Reveal } from "./ui";

export function Kenapa() {
  return (
    <section
      id="kenapa-kalibra"
      className="relative bg-[linear-gradient(180deg,#FFF9F0_0%,#FFF3D1_45%,#F6F2E2_100%)] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-10 xl:px-0">
        <div className="grid items-center gap-10 lg:grid-cols-[700px_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">Kenapa Kalibra</p>
            <h2 className="h-section mt-4 max-w-[680px] text-ink">
              Jadwal kuliah di SIAK, tugas di SCeLe, rapat di grup WA. Ujung-ujungnya ada yang kelewat.
            </h2>
          </Reveal>
          <SourceBubbles />
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          <StatCard to={[5, 20]} suffix="×" delay={0}>
            Mahasiswa ngecek jadwal secara manual tiap minggu, bolak-balik antar aplikasi.
          </StatCard>
          <StatCard to={[2, 3]} delay={0.08}>
            Aktivitas paralel yang dijalani sekaligus: kuliah, organisasi, kepanitiaan, magang.
          </StatCard>
          <Reveal delay={0.25} className="h-full">
            <figure className="card-hard lift flex h-full flex-col justify-between gap-6 !bg-brand p-7 text-white">
              <blockquote className="font-display text-[22px] font-semibold leading-[1.3] md:text-[24px]">
                “Jujur, belum ada alat apa-apa, jadi masih sering banget kelewat.”
              </blockquote>
              <figcaption className="text-[13px] text-white/85">Mahasiswa Fasilkom UI, wawancara pengguna</figcaption>
            </figure>
          </Reveal>
        </div>
        <p className="mt-8 text-[13px] text-ink-500">
          Sumber: riset pengguna Kelompok 11 PPD Fasilkom UI (PRD Kalibra, 2026).
        </p>
      </div>
    </section>
  );
}

function SourceBubbles() {
  // null = still the original "where schedules live" bubble.
  // A string = replaced for good by a Kalibra feature.
  const [labels, setLabels] = useState<(string | null)[]>(() => SOURCE_BUBBLES.map(() => null));
  const next = useRef(0);
  const lastSwap = useRef<number[]>(SOURCE_BUBBLES.map(() => 0));

  const swap = (i: number, now: number) => {
    // Ignore the extra mouseenter fired when the row reflows under the cursor.
    if (now - lastSwap.current[i] < 700) return;
    lastSwap.current[i] = now;
    const label = FEATURE_POOL[next.current % FEATURE_POOL.length];
    next.current += 1;
    setLabels((l) => {
      const n = [...l];
      n[i] = label;
      return n;
    });
  };

  const replaced = labels.filter(Boolean).length;

  return (
    <div>
      <ul className="flex max-w-[460px] flex-wrap gap-3" aria-label="Tempat jadwal biasanya berceceran. Arahkan kursor atau tap buat ganti jadi fitur Kalibra.">
        {SOURCE_BUBBLES.map((b, i) => {
          const label = labels[i];
          return (
            <motion.li
              key={b.front}
              layout
              initial={{ opacity: 0, y: 12, rotate: 0 }}
              whileInView={{ opacity: 1, y: 0, rotate: label ? 0 : b.rot }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: EASE, delay: label ? 0 : i * 0.08 }}
              style={{ perspective: 700 }}
            >
              <button
                type="button"
                className="block text-left"
                aria-label={label ? `Fitur Kalibra: ${label}. Klik buat fitur lain.` : `${b.front}. Klik buat ganti jadi fitur Kalibra.`}
                onMouseEnter={(e) => {
                  if (!window.matchMedia("(hover: none)").matches) swap(i, e.timeStamp);
                }}
                onClick={(e) => {
                  // Touch and keyboard swap on tap / Enter. Mouse already swapped on hover.
                  if (e.detail === 0 || window.matchMedia("(hover: none)").matches) swap(i, e.timeStamp);
                }}
              >
                <motion.span
                  key={label ?? "source"}
                  initial={label ? { rotateX: -90, opacity: 0 } : false}
                  animate={{ rotateX: 0, opacity: 1 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className={
                    label
                      ? "flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-full border-2 border-brand bg-brand-soft px-4 py-2.5 text-[15px] font-semibold text-brand"
                      : `flex min-h-[48px] items-center rounded-full border-2 border-ink ${b.bg} px-4 py-2.5 text-[15px] font-semibold text-ink`
                  }
                >
                  {label && (
                    <svg viewBox="0 0 16 16" className="size-4 shrink-0" aria-hidden>
                      <circle cx="8" cy="8" r="8" fill="#3B2BD0" />
                      <path d="M4.6 8.2l2.2 2.2 4.6-4.6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
                    </svg>
                  )}
                  {label ?? b.front}
                </motion.span>
              </button>
            </motion.li>
          );
        })}
      </ul>
      <p className="mt-4 flex items-center gap-3 text-[13px] text-ink-500">
        {replaced === 0
          ? "Arahkan kursor atau tap bubble-nya."
          : replaced < SOURCE_BUBBLES.length
            ? "Terus, ganti semuanya jadi fitur Kalibra."
            : "Nah, semua beres di satu aplikasi."}
        {replaced > 0 && (
          <button
            type="button"
            onClick={() => setLabels(SOURCE_BUBBLES.map(() => null))}
            className="font-semibold text-brand underline-offset-2 hover:underline"
          >
            Ulangi
          </button>
        )}
      </p>
    </div>
  );
}

function StatCard({
  to,
  suffix = "",
  delay,
  children,
}: {
  to: [number, number];
  suffix?: string;
  delay: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [vals, setVals] = useState<[number, number]>(to);

  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, 1, {
      duration: 0.9,
      ease: EASE,
      onUpdate: (p) => setVals([Math.round(to[0] * p), Math.round(to[1] * p)]),
    });
    return () => c.stop();
  }, [inView, reduce, to]);

  return (
    <Reveal delay={delay} className="h-full">
      <div className="card-hard lift flex h-full flex-col gap-4 p-7">
        <span
          ref={ref}
          className="font-display text-[56px] font-extrabold leading-none tracking-[-0.03em] text-ink md:text-[64px]"
          aria-label={`${to[0]} sampai ${to[1]}${suffix}`}
        >
          {vals[0]}–{vals[1]}
          {suffix}
        </span>
        <p className="max-w-[324px] text-[16px] leading-[1.55] text-ink-700">{children}</p>
      </div>
    </Reveal>
  );
}
