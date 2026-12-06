"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PlanId } from "@/lib/content";
import { getIntent, subscribeIntent } from "@/lib/waitlist-intent";
import { EASE } from "./ui";

type Status = "idle" | "loading" | "ok" | "exists" | "error";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PLAN_LABEL: Record<PlanId, string> = { gratis: "Gratis", pro: "Kalibra Pro", fakultas: "Fakultas" };

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [invalid, setInvalid] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [plan, setPlan] = useState<PlanId | "">("");
  const [source, setSource] = useState("");
  const [pulse, setPulse] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const honeypot = useRef<HTMLInputElement>(null);

  // Pick up plan/source from any CTA, and from a shared link like #waitlist?plan=pro
  useEffect(() => {
    const m = window.location.hash.match(/plan=(gratis|pro|fakultas)/);
    const initial = m ? setTimeout(() => setPlan(m[1] as PlanId), 0) : undefined;
    const apply = () => {
      const i = getIntent();
      setPlan(i.plan);
      setSource(i.source);
      setPulse((p) => p + 1);
      setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 650);
    };
    const unsub = subscribeIntent(apply);
    return () => {
      clearTimeout(initial);
      unsub();
    };
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "loading") return;
    const value = email.trim().toLowerCase();
    if (!EMAIL_RE.test(value)) {
      setInvalid(true);
      setShakeKey((k) => k + 1);
      inputRef.current?.focus();
      return;
    }
    setInvalid(false);
    setStatus("loading");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: value,
          plan,
          source: source || "waitlist",
          website: honeypot.current?.value ?? "",
        }),
      });
      if (res.status === 400) {
        setStatus("idle");
        setInvalid(true);
        setShakeKey((k) => k + 1);
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { status?: string };
      if (!res.ok) throw new Error("save failed");
      setStatus(data.status === "exists" ? "exists" : "ok");
    } catch {
      setStatus("error");
    }
  };

  const done = status === "ok" || status === "exists";

  return (
    <section id="waitlist" className="relative bg-[linear-gradient(180deg,#FFFAF3_0%,#FFFFFF_100%)] py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-3 md:px-10 xl:px-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="relative overflow-hidden rounded-[28px] border-2 border-ink bg-[linear-gradient(120deg,#3B2BD0_0%,#7A55F0_55%,#9B6BFF_100%)] px-5 py-16 text-center shadow-[8px_8px_0_#1B1740] md:px-10 md:py-20"
        >
          <div className="float-a absolute -left-16 -top-24 size-[200px] rounded-full bg-sun md:-left-10 md:-top-20 md:size-[230px]" aria-hidden />
          <div className="float-b absolute -bottom-24 -right-14 size-[170px] rounded-full bg-coral md:-bottom-10 md:-right-12 md:size-[160px]" aria-hidden />

          <div className="relative">
            <p className="text-[13px] font-bold tracking-[0.12em] text-sun">CLOSED BETA · JANUARI 2027</p>
            <h2 className="mx-auto mt-4 max-w-[820px] font-display text-[clamp(32px,4.6vw,56px)] font-bold leading-[1.05] tracking-[-0.03em] text-white">
              Semester depan, nggak ada lagi deadline yang kelewat.
            </h2>
            <p className="mx-auto mt-5 max-w-[620px] text-[16px] leading-[1.55] text-white/90 md:text-[18px]">
              Daftar waitlist sekarang. Kursi closed beta terbatas buat mahasiswa Fasilkom UI, gratis.
            </p>

            <div className="mx-auto mt-9 max-w-[560px]">
              <AnimatePresence mode="wait" initial={false}>
                {done ? (
                  <Success key="ok" exists={status === "exists"} />
                ) : (
                  <motion.form
                    key="form"
                    noValidate
                    onSubmit={submit}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    aria-describedby="waitlist-note"
                  >
                    {plan && (
                      <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[13px] font-medium text-white">
                        Paket pilihan: <strong>{PLAN_LABEL[plan]}</strong>
                        <button
                          type="button"
                          onClick={() => setPlan("")}
                          className="ml-1 rounded-full px-1 text-white/80 hover:text-white"
                          aria-label="Hapus pilihan paket"
                        >
                          ×
                        </button>
                      </p>
                    )}
                    <div
                      key={`${shakeKey}-${pulse}`}
                      className={`flex flex-col gap-2 rounded-[28px] border-2 bg-white p-1.5 sm:flex-row sm:items-center sm:rounded-full ${
                        invalid ? "shake border-coral" : "border-ink"
                      } ${pulse > 0 && shakeKey === 0 ? "pulse-ring" : ""}`}
                    >
                      <label htmlFor="waitlist-email" className="sr-only">
                        Email kampus kamu
                      </label>
                      <input
                        ref={inputRef}
                        id="waitlist-email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="Email kampus kamu (…@ui.ac.id)"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (invalid) setInvalid(false);
                          if (status === "error") setStatus("idle");
                        }}
                        aria-invalid={invalid}
                        aria-describedby={invalid ? "waitlist-error" : undefined}
                        className="min-h-[52px] flex-1 rounded-full bg-transparent px-5 text-[16px] text-ink outline-none placeholder:text-ink-500"
                      />
                      {/* honeypot: hidden from people, bots fill it */}
                      <input
                        ref={honeypot}
                        type="text"
                        name="website"
                        tabIndex={-1}
                        autoComplete="off"
                        className="absolute -left-[9999px] h-0 w-0 opacity-0"
                        aria-hidden
                      />
                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="btn btn-sun !min-h-[52px] !px-6 !text-[16px] disabled:cursor-wait disabled:opacity-90"
                      >
                        {status === "loading" ? (
                          <>
                            <span className="size-4 animate-spin rounded-full border-2 border-ink border-t-transparent" aria-hidden />
                            Lagi nyimpen…
                          </>
                        ) : (
                          "Gabung waitlist"
                        )}
                      </button>
                    </div>
                    <div className="min-h-[28px] pt-3 text-[14px] font-medium" aria-live="polite">
                      {invalid && (
                        <p id="waitlist-error" className="inline-block rounded-full bg-coral px-3 py-1 text-white">
                          Format emailnya belum bener nih.
                        </p>
                      )}
                      {status === "error" && (
                        <p className="inline-block rounded-full bg-coral px-3 py-1 text-white">Gagal nyimpen, coba lagi sebentar ya.</p>
                      )}
                    </div>
                    <p id="waitlist-note" className="text-[13px] text-white/80">
                      Tanpa spam. Kami cuma kirim email saat beta dibuka.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Success({ exists }: { exists: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="relative mx-auto flex max-w-[520px] items-center gap-4 rounded-[24px] border-2 border-ink bg-white p-4 pr-6 text-left shadow-hard"
      role="status"
    >
      {!exists && <Confetti />}
      <Image src="/kibby-hai-hd.png" alt="" width={70} height={82} className="shrink-0" />
      <div>
        <p className="flex items-center gap-2 font-display text-[20px] font-bold text-ink">
          <svg viewBox="0 0 16 16" className="size-5" aria-hidden>
            <circle cx="8" cy="8" r="8" fill="#1FBF8F" />
            <path d="M4.6 8.2l2.2 2.2 4.6-4.6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          {exists ? "Udah terdaftar kok!" : "Kamu udah masuk waitlist!"}
        </p>
        <p className="mt-1 text-[15px] leading-snug text-ink-700">
          {exists
            ? "Email ini udah ada di waitlist kok. Tunggu kabar dari kami ya!"
            : "Kami kabarin lewat email pas closed beta dibuka."}
        </p>
      </div>
    </motion.div>
  );
}

const CONFETTI_COLORS = ["#3B2BD0", "#FFC93C", "#FF6A4D", "#1FBF8F"];

function Confetti() {
  const reduce = useReducedMotion();
  const [pieces] = useState(() =>
    Array.from({ length: 28 }).map((_, i) => ({
      x: (Math.random() - 0.5) * 520,
      y: -(60 + Math.random() * 160),
      r: Math.random() * 540 - 270,
      c: CONFETTI_COLORS[i % 4],
      w: 6 + Math.random() * 6,
    })),
  );
  if (reduce) return null;
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2" aria-hidden>
      {pieces.map((p, i) => (
        <motion.span
          key={i}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0 }}
          animate={{ x: p.x, y: [0, p.y, p.y + 140], opacity: [1, 1, 0], rotate: p.r }}
          transition={{ duration: 1, ease: "easeOut" }}
          style={{ background: p.c, width: p.w, height: p.w * 0.5 }}
          className="absolute rounded-[2px]"
        />
      ))}
    </div>
  );
}
