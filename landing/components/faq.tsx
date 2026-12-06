"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FAQS } from "@/lib/content";
import { EASE, Reveal, SpeechBubble } from "./ui";

const POSES = [
  { src: "/kibby-merayakan.png", alt: "Kibby merayakan" },
  { src: "/kibby-melambai.png", alt: "Kibby menunjuk ke jawaban" },
  { src: "/kibby-hai.png", alt: "Kibby bawa kalender" },
  { src: "/kibby-dadah.png", alt: "Kibby melambai" },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const [nah, setNah] = useState(false);
  const [pose, setPose] = useState(-1);
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(t.current), []);

  const toggle = (i: number) => {
    const next = open === i ? null : i;
    setOpen(next);
    setPose((p) => (next === null ? -1 : p + 1));
    if (next !== null) {
      setNah(true);
      clearTimeout(t.current);
      t.current = setTimeout(() => setNah(false), 2000);
    }
  };

  return (
    <section id="faq" className="relative bg-[linear-gradient(180deg,#F7F2F6_0%,#FFF9F0_40%,#FFFAF3_100%)] py-16 md:py-20">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-5 md:px-10 lg:grid-cols-[400px_1fr] lg:gap-20 xl:px-0">
        <div className="flex flex-col">
          <Reveal>
            <p className="eyebrow">FAQ</p>
            <h2 className="h-section mt-4 max-w-[400px] text-ink lg:!text-[48px]">Masih ada yang bikin ragu?</h2>
          </Reveal>
          <div className="relative mt-6 flex h-[200px] items-end lg:mt-10 lg:h-[330px]">
            <div className="float-kibby relative h-[190px] w-[170px] lg:h-[320px] lg:w-[290px]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={pose < 0 ? "mikir" : POSES[pose % POSES.length].src}
                  initial={{ opacity: 0, scale: 0.9, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20 }}
                  className="absolute inset-0 origin-bottom"
                >
                  <Image
                    src={pose < 0 ? "/kibby-mikir.png" : POSES[pose % POSES.length].src}
                    alt={pose < 0 ? "Kibby lagi mikir" : POSES[pose % POSES.length].alt}
                    fill
                    sizes="(min-width: 1024px) 290px, 170px"
                    className="object-contain object-bottom"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            <span
              className="absolute bottom-0 left-[30px] h-3 w-[120px] rounded-[50%] bg-ink/10 blur-[2px] lg:w-[190px]"
              aria-hidden
            />
            <div className="absolute left-[150px] top-2 w-[180px] lg:left-[210px] lg:top-4" aria-live="polite">
              <AnimatePresence mode="wait">
                <motion.div
                  key={nah ? "nah" : "klik"}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 420, damping: 18 }}
                  className="origin-bottom-left"
                >
                  <SpeechBubble tail="left">{nah ? "Nah, itu jawabannya!" : "Klik pertanyaannya, Kibby jawabin!"}</SpeechBubble>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <ul className="flex flex-col gap-3.5 self-start">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <motion.li
                key={f.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: EASE, delay: i * 0.06 }}
                className={`rounded-[18px] border-2 border-ink transition-[background-color,box-shadow] duration-200 ${
                  isOpen ? "bg-brand-soft shadow-hard-lg" : "bg-white hover:shadow-hard"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`${id}-q`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a`}
                    onClick={() => toggle(i)}
                    className="flex w-full items-center justify-between gap-4 rounded-[18px] px-6 py-5 text-left text-[17px] font-semibold text-ink md:text-[18px]"
                  >
                    {f.q}
                    <span
                      className={`grid size-7 shrink-0 place-items-center rounded-full border-2 border-ink transition-[background-color,transform] duration-250 ${
                        isOpen ? "rotate-180 bg-brand text-white" : "bg-white text-ink"
                      }`}
                      aria-hidden
                    >
                      <svg viewBox="0 0 12 12" className="size-3">
                        <path d="M2 6h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                        <path
                          d="M6 2v8"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          className={`origin-center transition-transform duration-250 ${isOpen ? "scale-y-0" : ""}`}
                        />
                      </svg>
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`${id}-a`}
                      role="region"
                      aria-labelledby={`${id}-q`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-[16px] leading-[1.6] text-ink-700">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
