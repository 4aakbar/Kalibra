"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EASE, EventCard, Reveal } from "./ui";

export function Fitur() {
  return (
    <section
      id="fitur"
      className="relative bg-[linear-gradient(180deg,#F3F2F5_0%,#FFF9F0_50%,#F7F1F6_100%)] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-10 xl:px-0">
        <Reveal className="mx-auto max-w-[900px] text-center">
          <p className="eyebrow">Fitur utama</p>
          <h2 className="h-section mt-4 text-ink">Satu chat, semua jadwal beres.</h2>
          <p className="mx-auto mt-4 max-w-[620px] text-[17px] leading-[1.55] text-ink-700 md:text-[19px]">
            Tiga hal yang dikerjain Kalibra biar kamu bisa fokus ke tugasnya, bukan ke nyatet tugasnya.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            n="01"
            title="Catat lewat chat"
            body="Ketik pakai bahasa sehari-hari. Kalau ada yang kurang, misalnya jam selesai, Kalibra nanya balik dulu sebelum bikin draf."
            demoBg="bg-brand-soft"
            delay={0}
          >
            <ChatDemo />
          </FeatureCard>
          <FeatureCard
            n="02"
            title="Kalender terpusat"
            body="Lima warna kategori, tampilan harian, mingguan, dan bulanan. Kuliah, organisasi, magang, semuanya ngumpul di satu tempat."
            demoBg="bg-sky-soft"
            delay={0.1}
          >
            <CalendarDemo />
          </FeatureCard>
          <FeatureCard
            n="03"
            title="Pengingat yang nyampe"
            body="Tandai Selesai atau Tunda langsung dari notifikasi. Daftar deadline diurutin dari yang paling mepet."
            demoBg="bg-coral-soft"
            delay={0.2}
            className="md:col-span-2 lg:col-span-1"
          >
            <DeadlineDemo />
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}

function FeatureCard({
  n,
  title,
  body,
  demoBg,
  delay,
  className = "",
  children,
}: {
  n: string;
  title: string;
  body: string;
  demoBg: string;
  delay: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal delay={delay} className={className}>
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.2 }}
        className="card-hard flex h-full flex-col overflow-hidden hover:!shadow-[9px_9px_0_#1B1740]"
      >
        <div className={`flex min-h-[300px] items-center justify-center border-b-2 border-ink px-5 py-8 sm:px-6 md:min-h-[404px] ${demoBg}`}>
          {children}
        </div>
        <div className="flex-1 p-7">
          <p className="text-[13px] font-bold tracking-[0.12em] text-brand">{n}</p>
          <h3 className="mt-2 font-display text-[26px] font-bold tracking-[-0.02em] text-ink md:text-[28px]">{title}</h3>
          <p className="mt-3 max-w-[340px] text-[16px] leading-[1.55] text-ink-700">{body}</p>
        </div>
      </motion.article>
    </Reveal>
  );
}

const bubbleIn = (i: number) => ({
  initial: { opacity: 0, y: 10, scale: 0.97 },
  whileInView: { opacity: 1, y: 0, scale: 1 },
  viewport: { once: true, amount: 0.8 },
  transition: { duration: 0.35, ease: EASE, delay: 0.2 + i * 0.4 },
});

function ChatDemo() {
  return (
    <div className="flex w-full max-w-[280px] flex-col gap-2.5" aria-hidden>
      <motion.p {...bubbleIn(0)} className="rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-[14px] text-white">
        Futsal Sabtu sore di Balairung
      </motion.p>
      <motion.p {...bubbleIn(1)} className="rounded-2xl rounded-bl-md border border-line bg-white px-4 py-2.5 text-[14px] text-ink">
        Oke! Mulai jam berapa, dan selesainya jam berapa?
      </motion.p>
      <motion.p {...bubbleIn(2)} className="rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-[14px] text-white">
        16.00 sampai 18.00
      </motion.p>
    </div>
  );
}

function CalendarDemo() {
  const items = [
    { title: "Statistika — Kelas C", meta: "Sel 13.00 – 14.40 · Gedung B", cat: "Kuliah" as const },
    { title: "Rapat divisi acara", meta: "Rab 19.00 – 20.00 · Online", cat: "Organisasi" as const },
    { title: "Daily standup magang", meta: "19.00 – 19.30 · Online", cat: "Magang" as const },
  ];
  return (
    <div className="flex w-full max-w-[332px] flex-col gap-2.5" aria-hidden>
      {items.map((it, i) => (
        <motion.div
          key={it.title}
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.45, ease: EASE, delay: 0.15 + i * 0.12 }}
        >
          <EventCard {...it} className="!py-3" />
        </motion.div>
      ))}
    </div>
  );
}

function DeadlineRow({
  title,
  meta,
  badge,
  badgeCls,
}: {
  title: string;
  meta: string;
  badge: string;
  badgeCls: string;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-line bg-white px-3.5 py-3">
      <span className="size-5 shrink-0 rounded-md border-2 border-ink-500/50" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-[14px] font-semibold text-ink">{title}</p>
        <p className="text-[12px] text-ink-500">{meta}</p>
      </div>
      <span className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-semibold ${badgeCls}`}>{badge}</span>
    </div>
  );
}

function DeadlineDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.8 });
  const reduce = useReducedMotion();
  const [fired, setFired] = useState(false);
  const done = inView && (Boolean(reduce) || fired);

  useEffect(() => {
    if (!inView || reduce) return;
    const t = setTimeout(() => setFired(true), 900);
    return () => clearTimeout(t);
  }, [inView, reduce]);

  return (
    <div ref={ref} className="flex w-full max-w-[332px] flex-col gap-2.5" aria-hidden>
      <DeadlineRow title="Tugas 3 Statistika" meta="STAT · Jum, 6 Nov 23.55" badge="2 jam lagi" badgeCls="bg-coral text-white" />
      <DeadlineRow title="Proposal kepanitiaan" meta="Panitia · Sab, 7 Nov 20.00" badge="Besok" badgeCls="bg-sun text-ink" />
      <div className="flex items-center gap-3 rounded-2xl border border-line bg-white px-3.5 py-3">
        <span
          className={`grid size-5 shrink-0 place-items-center rounded-md border-2 transition-colors duration-300 ${
            done ? "border-mint bg-mint" : "border-ink-500/50 bg-white"
          }`}
        >
          <svg viewBox="0 0 16 16" className="size-3.5">
            <motion.path
              d="M3.5 8.4l3 3 6-6.4"
              fill="none"
              stroke="#fff"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{ pathLength: done ? 1 : 0 }}
              transition={{ duration: 0.35 }}
            />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <p className={`truncate text-[14px] font-semibold transition-colors duration-500 ${done ? "text-ink-500/70" : "text-ink"}`}>
            Laporan PRD Kalibra
          </p>
          <p className="text-[12px] text-ink-500">PPD · {done ? "Selesai" : "Hari ini 21.00"}</p>
        </div>
        <motion.span
          key={done ? "done" : "todo"}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] font-semibold ${
            done ? "bg-mint-soft text-mint" : "bg-coral-soft text-coral"
          }`}
        >
          {done ? "Selesai" : "Hari ini"}
        </motion.span>
      </div>
    </div>
  );
}
