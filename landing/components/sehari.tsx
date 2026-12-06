"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { CategoryChip, EASE, EventCard, Reveal } from "./ui";

type Row = {
  time: string;
  pill: string;
  title: string;
  body: string;
  card: React.ReactNode;
  textSide: "left" | "right";
};

const ROWS: Row[] = [
  {
    time: "06.30",
    pill: "bg-sun text-ink",
    title: "Ringkasan pagi",
    body: "Bangun, langsung tau hari ini ngapain aja. Nggak perlu buka 4 aplikasi.",
    textSide: "left",
    card: (
      <div className="w-full max-w-[340px] rounded-2xl border-2 border-ink bg-white p-5">
        <p className="text-[13px] font-medium tracking-wide text-ink-500">Rabu, 4 November</p>
        <p className="mt-1 font-display text-[22px] font-bold text-ink">3 jadwal · 1 deadline</p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <CategoryChip cat="Kuliah" />
          <CategoryChip cat="Organisasi" />
          <CategoryChip cat="Tugas" />
        </div>
      </div>
    ),
  },
  {
    time: "10.00",
    pill: "bg-sky text-white",
    title: "Kuliah tanpa nyari-nyari ruang",
    body: "Kalender udah nyatet kelas, ruangan, dan jamnya. Warnanya beda per kategori.",
    textSide: "right",
    card: <EventCard title="Basis Data — Kelas B" meta="10.00 – 11.40 · Gedung A 2.2304" cat="Kuliah" className="w-full max-w-[380px]" />,
  },
  {
    time: "13.15",
    pill: "bg-violet text-white",
    title: "Atur kerja kelompok",
    body: "Ketik aja ke Kalibra. Dia nanya kalau ada yang kurang, terus nunjukin draf buat kamu cek.",
    textSide: "left",
    card: (
      <div className="flex w-full max-w-[380px] flex-col gap-2">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.35, ease: EASE, delay: 0.25 }}
          className="ml-auto rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-[14px] text-white"
        >
          Kerja kelompok PPD Jumat jam 4 di perpus
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 0.35, ease: EASE, delay: 0.85 }}
          className="mr-6 rounded-2xl rounded-bl-md border border-line bg-white px-4 py-2.5 text-[14px] text-ink"
        >
          Siap, udah aku simpan. Diingetin 1 jam sebelumnya ya!
        </motion.p>
      </div>
    ),
  },
  {
    time: "18.00",
    pill: "bg-coral text-white",
    title: "Deadline nggak nyelip",
    body: "Pengingat datang duluan. Selesai? Tandai langsung dari notifikasinya.",
    textSide: "right",
    card: (
      <div className="flex w-full max-w-[380px] items-center gap-3 rounded-2xl border border-line bg-white p-4">
        <span className="size-5 shrink-0 rounded-md border-2 border-ink-500/60" />
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold text-ink">Tugas 2 Basis Data</p>
          <p className="text-[12.5px] text-ink-500">BASDAT · Hari ini 20.00</p>
        </div>
        <motion.span
          initial={{ scale: 1 }}
          whileInView={{ scale: [1, 1.15, 1] }}
          viewport={{ once: true, amount: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="rounded-full bg-coral px-2.5 py-1 text-[12px] font-semibold text-white"
        >
          2 jam lagi
        </motion.span>
      </div>
    ),
  },
  {
    time: "22.30",
    pill: "bg-mint text-ink",
    title: "Tidur tenang",
    body: "Besok udah kecatat semua. Kalibra yang inget, kamu yang istirahat.",
    textSide: "left",
    card: (
      <div className="flex w-full max-w-[370px] items-center gap-3 rounded-2xl border-2 border-ink bg-mint-soft px-5 py-4">
        <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden>
          <motion.path
            d="M4 12.5l5 5L20 6.5"
            fill="none"
            stroke="#1FBF8F"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, amount: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          />
        </svg>
        <p className="text-[15px] font-semibold text-ink">Besok: 2 jadwal, semuanya udah dicatat.</p>
      </div>
    ),
  },
];

export function Sehari() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const moonOpacity = useTransform(scrollYProgress, [0.9, 1], [0, 1]);

  return (
    <section
      id="sehari"
      className="relative bg-[linear-gradient(180deg,#F6F2E2_0%,#FFF3D1_12%,#E4F0FF_50%,#ECEAFB_88%,#F3F2F5_100%)] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-10 xl:px-0">
        <Reveal className="text-center">
          <p className="eyebrow">Sehari bareng Kalibra</p>
          <h2 className="h-section mt-4 text-ink">Gini rasanya hari Rabu kamu.</h2>
        </Reveal>

        <div ref={ref} className="relative mx-auto mt-14 max-w-[1100px] pb-2 pt-14 md:mt-16">
          {/* rail */}
          <div className="absolute bottom-12 left-[42px] top-14 w-[3px] -translate-x-1/2 rounded bg-ink/10 md:left-1/2" aria-hidden />
          <motion.div
            style={reduce ? undefined : { scaleY }}
            className="absolute bottom-12 left-[42px] top-14 w-[3px] origin-top -translate-x-1/2 rounded bg-ink md:left-1/2"
            aria-hidden
          />
          {/* sun cap */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease: EASE }}
            className="absolute left-[42px] top-0 -translate-x-1/2 md:left-1/2"
            aria-hidden
          >
            <svg viewBox="0 0 44 44" className="spin-slow size-11">
              <circle cx="22" cy="22" r="8" fill="#FFC93C" stroke="#1B1740" strokeWidth="2" />
              {Array.from({ length: 8 }).map((_, i) => (
                <line
                  key={i}
                  x1="22"
                  y1="5"
                  x2="22"
                  y2="10"
                  stroke="#1B1740"
                  strokeWidth="2"
                  strokeLinecap="round"
                  transform={`rotate(${i * 45} 22 22)`}
                />
              ))}
            </svg>
          </motion.div>

          <ol className="relative flex flex-col gap-14 md:gap-16">
            {ROWS.map((r) => (
              <TimelineRow key={r.time} row={r} />
            ))}
          </ol>

          {/* moon cap */}
          <motion.div
            style={reduce ? undefined : { opacity: moonOpacity }}
            className="relative ml-[20px] mt-3 grid size-11 place-items-center rounded-full border-2 border-ink bg-brand-soft md:mx-auto"
            aria-hidden
          >
            <svg viewBox="0 0 24 24" className="size-5">
              <path d="M15.5 3.5a8.5 8.5 0 1 0 5 13.6A7 7 0 0 1 15.5 3.5z" fill="#3B2BD0" />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function TimelineRow({ row }: { row: Row }) {
  const textLeft = row.textSide === "left";
  const text = (
    <motion.div
      initial={{ opacity: 0, x: textLeft ? -40 : 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, ease: EASE }}
      className={`max-w-[420px] ${textLeft ? "md:ml-auto md:text-right" : ""}`}
    >
      <h3 className="font-display text-[24px] font-bold leading-tight tracking-[-0.02em] text-ink md:text-[30px]">
        {row.title}
      </h3>
      <p className="mt-2 text-[16px] leading-[1.55] text-ink-700 md:text-[17px]">{row.body}</p>
    </motion.div>
  );
  const card = (
    <motion.div
      initial={{ opacity: 0, x: textLeft ? 40 : -40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.5, ease: EASE, delay: 0.12 }}
      className={`flex ${textLeft ? "" : "md:justify-end"}`}
    >
      {row.card}
    </motion.div>
  );

  return (
    <li className="grid grid-cols-[84px_1fr] gap-x-2 items-center gap-y-4 md:grid-cols-[1fr_120px_1fr]">
      <div className="row-span-2 flex justify-center self-start md:col-start-2 md:row-span-1 md:row-start-1 md:self-center">
        <motion.span
          initial={{ scale: 0.6, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 1, margin: "0px 0px -35% 0px" }}
          transition={{ type: "spring", stiffness: 420, damping: 14 }}
          className={`relative z-10 rounded-full border-2 border-ink px-3.5 py-2 font-display text-[16px] font-bold shadow-hard md:text-[17px] ${row.pill}`}
        >
          {row.time}
        </motion.span>
      </div>
      {/* Mobile: text then card, both right of the rail. Desktop: alternate sides. */}
      <div className={`col-start-2 md:row-start-1 ${textLeft ? "md:col-start-1" : "md:col-start-3"}`}>{text}</div>
      <div className={`col-start-2 md:row-start-1 ${textLeft ? "md:col-start-3" : "md:col-start-1"}`}>{card}</div>
    </li>
  );
}
