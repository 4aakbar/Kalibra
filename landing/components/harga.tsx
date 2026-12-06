"use client";

import { motion } from "motion/react";
import { CONTACT_EMAIL, PLANS } from "@/lib/content";
import { EASE, Reveal, WaitlistButton } from "./ui";

const STYLE = {
  gratis: {
    row: "bg-white",
    name: "text-ink",
    price: "text-ink",
    sub: "text-ink-500",
    chip: "bg-[#F6EEE1] text-ink",
    btn: "btn btn-soft",
  },
  pro: {
    row: "bg-brand text-white !shadow-[8px_8px_0_#1B1740]",
    name: "text-white",
    price: "text-white",
    sub: "text-white/85",
    chip: "bg-violet text-white",
    btn: "btn bg-lav text-brand border-2 border-transparent hover:-translate-y-0.5 hover:bg-white",
  },
  fakultas: {
    row: "bg-sun-soft",
    name: "text-ink",
    price: "text-ink",
    sub: "text-ink-700",
    chip: "bg-white text-ink",
    btn: "btn btn-outline",
  },
} as const;

export function Harga() {
  return (
    <section
      id="harga"
      className="relative bg-[linear-gradient(180deg,#F7F1F6_0%,#F0ECFF_50%,#F7F2F6_100%)] py-16 md:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-10 xl:px-0">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Harga</p>
            <h2 className="h-section mt-4 max-w-[680px] text-ink">Harga yang masuk akal buat kantong mahasiswa.</h2>
          </div>
          <p className="text-[15px] text-ink-500 md:pb-2">Harga peluncuran, bisa berubah setelah closed beta.</p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-5">
          {PLANS.map((p, i) => {
            const s = STYLE[p.id];
            const isPro = p.id === "pro";
            return (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, ease: EASE, delay: i * 0.08 }}
                className={`card-hard lift grid items-center gap-6 rounded-[22px] p-6 md:p-8 lg:grid-cols-[300px_1fr_auto] lg:gap-10 lg:py-9 ${s.row}`}
                aria-label={`Paket ${p.name}`}
              >
                <div>
                  <h3 className={`flex items-center gap-2.5 font-display text-[22px] font-bold ${s.name}`}>
                    {p.name}
                    {isPro && (
                      <motion.span
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ type: "spring", stiffness: 500, damping: 12, delay: 0.4 }}
                        className="rounded-full bg-sun px-2.5 py-1 font-body text-[11px] font-bold tracking-[0.06em] text-ink"
                      >
                        FAVORIT
                      </motion.span>
                    )}
                  </h3>
                  <p
                    className={`mt-1 font-display font-bold tracking-[-0.03em] ${s.price} ${
                      p.id === "fakultas" ? "text-[28px] leading-tight md:text-[30px]" : "text-[40px] leading-none md:text-[44px]"
                    }`}
                  >
                    {p.price}
                  </p>
                  <p className={`mt-2 text-[14px] ${s.sub}`}>{p.sub}</p>
                </div>

                <ul className="flex flex-wrap gap-2.5">
                  {p.chips.map((c, ci) => (
                    <motion.li
                      key={c}
                      initial={{ opacity: 0, y: 6 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: 0.25 + ci * 0.04 }}
                      className={`rounded-full px-3.5 py-2 text-[14px] font-medium ${s.chip}`}
                    >
                      {c}
                    </motion.li>
                  ))}
                </ul>

                <div className="lg:justify-self-end">
                  {p.id === "fakultas" && CONTACT_EMAIL ? (
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Paket Fakultas Kalibra")}`}
                      className={`${s.btn} w-full sm:w-auto`}
                    >
                      {p.cta}
                    </a>
                  ) : (
                    <WaitlistButton source="harga" plan={p.id} className={`${s.btn} w-full min-w-[170px] sm:w-auto`}>
                      {p.cta}
                    </WaitlistButton>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
