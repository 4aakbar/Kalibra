"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { FAQS } from "@/lib/content";
import { EASE, Reveal, SpeechBubble } from "./ui";

const POSES = [
  { src: "/kibby-merayakan-hd.png", alt: "Kibby merayakan" },
  { src: "/kibby-melambai-hd.png", alt: "Kibby menunjuk ke jawaban" },
  { src: "/kibby-hai-hd.png", alt: "Kibby bawa kalender" },
  { src: "/kibby-dadah-hd.png", alt: "Kibby melambai" },
];

const HINT = "Klik pertanyaannya, nanti Kibby yang jawab di sini!";

/**
 * FAQ as a chat with Kibby: questions don't expand. The picked question turns purple
 * and Kibby answers it in the speech bubble (desktop: big Kibby on the left;
 * phones: a small Kibby reply right under the picked question).
 */
export function Faq() {
  const [active, setActive] = useState<number | null>(null);
  const [pose, setPose] = useState(-1);
  const reduce = useReducedMotion();

  const pick = (i: number) => {
    const next = active === i ? null : i;
    setActive(next);
    setPose((p) => (next === null ? -1 : p + 1));
  };

  const answer = active === null ? null : FAQS[active].a;
  const kibby = pose < 0 ? { src: "/kibby-mikir-hd.png", alt: "Kibby lagi mikir" } : POSES[pose % POSES.length];

  return (
    <section id="faq" className="relative bg-[linear-gradient(180deg,#F7F2F6_0%,#FFF9F0_40%,#FFFAF3_100%)] py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10 xl:px-0">
        {/* Heading sits above both columns, so Kibby + bubble line up with the questions */}
        <Reveal>
          <p className="eyebrow">FAQ</p>
          <h2 className="h-section mt-4 text-ink lg:!text-[48px]">Masih ada yang bikin ragu?</h2>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-[400px_1fr] lg:gap-20">
        <div className="hidden lg:flex lg:flex-col lg:justify-end">
          {/* Desktop: Kibby answers in the big bubble */}
          <div>
            <div className="flex items-end" id="faq-answer" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active ?? "hint"}
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98, transition: { duration: reduce ? 0 : 0.12 } }}
                  transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 24 }}
                  className={`origin-bottom-left ${answer ? "w-full" : "w-fit"}`}
                >
                  <SpeechBubble
                    tail="bottom-mid"
                    className={`!px-5 !py-4 !text-[15px] !leading-[1.55] ${answer ? "!font-medium" : ""}`}
                  >
                    {answer ?? HINT}
                  </SpeechBubble>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="relative mt-5 h-[370px]">
              <div className="float-kibby relative h-[360px] w-[330px]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={kibby.src}
                    initial={{ opacity: 0, scale: 0.9, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 20 }}
                    className="absolute inset-0 origin-bottom"
                  >
                    <Image src={kibby.src} alt={kibby.alt} fill sizes="330px" className="object-contain object-bottom" />
                  </motion.div>
                </AnimatePresence>
              </div>
              <span
                className="absolute bottom-0 left-[55px] h-3 w-[220px] rounded-[50%] bg-ink/10 blur-[2px]"
                aria-hidden
              />
            </div>
          </div>
        </div>

        <ul className="flex flex-col gap-3.5 self-start">
          {FAQS.map((f, i) => {
            const isActive = active === i;
            return (
              <motion.li
                key={f.q}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: EASE, delay: i * 0.06 }}
              >
                <h3>
                  <button
                    type="button"
                    aria-pressed={isActive}
                    aria-controls="faq-answer"
                    onClick={() => pick(i)}
                    className={`flex w-full items-center justify-between gap-4 rounded-[18px] border-2 border-ink px-6 py-5 text-left text-[17px] font-semibold transition-[background-color,color,box-shadow] duration-200 md:text-[18px] ${
                      isActive ? "bg-brand text-white shadow-hard-lg" : "bg-white text-ink hover:bg-brand-soft hover:shadow-hard"
                    }`}
                  >
                    {f.q}
                    <span
                      className={`grid size-8 shrink-0 place-items-center rounded-full border-2 transition-colors duration-200 ${
                        isActive ? "border-white bg-white text-brand" : "border-ink bg-white text-ink"
                      }`}
                      aria-hidden
                    >
                      {/* chat icon: Kibby answers */}
                      <svg viewBox="0 0 16 16" className="size-4">
                        <path
                          d="M3 3.5h10a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-1.5 1.5H8l-3 2.5V11.5H3A1.5 1.5 0 0 1 1.5 10V5A1.5 1.5 0 0 1 3 3.5Z"
                          fill={isActive ? "currentColor" : "none"}
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  </button>
                </h3>

                {/* Phones: Kibby replies right under the picked question */}
                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, transition: { duration: 0.1 } }}
                      transition={{ duration: reduce ? 0 : 0.25, ease: EASE }}
                      className="mt-3 flex items-end gap-3 lg:hidden"
                      aria-live="polite"
                    >
                      <Image src={kibby.src} alt="" width={56} height={64} className="h-16 w-14 shrink-0 object-contain" />
                      <SpeechBubble tail="left" className="!text-[14px] !font-medium !leading-[1.55]">
                        {f.a}
                      </SpeechBubble>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
        </div>
      </div>
    </section>
  );
}
