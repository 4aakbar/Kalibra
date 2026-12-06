"use client";

import { motion, type HTMLMotionProps } from "motion/react";
import Image from "next/image";
import { goToWaitlist } from "@/lib/waitlist-intent";
import type { PlanId } from "@/lib/content";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade + rise once when 20% of the element enters the viewport. */
export function Reveal({
  delay = 0,
  y = 16,
  className,
  children,
  ...rest
}: { delay?: number; y?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: EASE, delay }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** Every "Gabung waitlist" button goes through here. */
export function WaitlistButton({
  source,
  plan = "",
  className = "btn btn-primary",
  children = "Gabung waitlist",
}: {
  source: string;
  plan?: PlanId | "";
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <a
      href={plan ? `#waitlist?plan=${plan}` : "#waitlist"}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        goToWaitlist(source, plan);
      }}
    >
      {children}
    </a>
  );
}

export function Logo({ size = 36, textClass = "text-[22px]" }: { size?: number; textClass?: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Image src="/logo.png" alt="" width={size} height={size} className="rounded-[10px]" priority />
      <span className={`font-display font-bold tracking-tight text-ink ${textClass}`}>Kalibra</span>
    </span>
  );
}

export function CheckCircle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`size-4 shrink-0 ${className}`} aria-hidden>
      <circle cx="8" cy="8" r="8" fill="#1FBF8F" />
      <path d="M4.6 8.2l2.2 2.2 4.6-4.6" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const CATS = {
  Kuliah: { dot: "bg-sky", bg: "bg-sky-soft", bar: "bg-sky" },
  Tugas: { dot: "bg-coral", bg: "bg-coral-soft", bar: "bg-coral" },
  Organisasi: { dot: "bg-sun", bg: "bg-sun-soft", bar: "bg-sun" },
  Magang: { dot: "bg-mint", bg: "bg-mint-soft", bar: "bg-mint" },
  Pribadi: { dot: "bg-violet", bg: "bg-lav", bar: "bg-violet" },
} as const;
export type Category = keyof typeof CATS;
export const catStyle = (c: Category) => CATS[c];

export function CategoryChip({ cat, small = false }: { cat: Category; small?: boolean }) {
  const s = CATS[cat];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full ${s.bg} font-medium text-ink ${
        small ? "px-2 py-0.5 text-[10px]" : "px-3 py-1 text-[13px]"
      }`}
    >
      <span className={`rounded-full ${s.dot} ${small ? "size-1.5" : "size-2"}`} />
      {cat}
    </span>
  );
}

export function ClockIcon({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="8" cy="8" r="6.2" />
      <path d="M8 4.8V8l2.2 1.4" strokeLinecap="round" />
    </svg>
  );
}

export function EventCard({
  title,
  meta,
  cat,
  className = "",
}: {
  title: string;
  meta: string;
  cat: Category;
  className?: string;
}) {
  return (
    <div className={`flex gap-3 rounded-2xl border border-line bg-white p-3.5 ${className}`}>
      <span className={`w-1 shrink-0 rounded-full ${CATS[cat].bar}`} />
      <div className="min-w-0">
        <p className="text-[14px] font-semibold text-ink">{title}</p>
        <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-ink-500">
          <ClockIcon />
          {meta}
        </p>
        <div className="mt-2">
          <CategoryChip cat={cat} />
        </div>
      </div>
    </div>
  );
}

export function SpeechBubble({
  children,
  tail = "bottom-left",
  className = "",
  tailStyle,
}: {
  children: React.ReactNode;
  tail?: "bottom-left" | "bottom-mid" | "left" | "top-left" | "top";
  className?: string;
  /** Optional inline position for the tail, e.g. to point it at something off-center. */
  tailStyle?: React.CSSProperties;
}) {
  const tailPos =
    tail === "left"
      ? "-left-[9px] top-1/2 -translate-y-1/2 rotate-45 border-l-2 border-b-2"
      : tail === "bottom-mid"
        ? "-bottom-[9px] left-[110px] -rotate-45 border-l-2 border-b-2"
        : tail === "top"
        ? "-top-[9px] left-1/2 -ml-2 rotate-[135deg] border-l-2 border-b-2"
        : tail === "top-left"
        ? "-top-[9px] left-6 rotate-[135deg] border-l-2 border-b-2"
        : "-bottom-[9px] left-6 -rotate-45 border-l-2 border-b-2";
  return (
    <div
      className={`relative rounded-2xl border-2 border-ink bg-white px-3.5 py-2.5 text-[13px] font-semibold leading-snug text-ink shadow-hard ${className}`}
    >
      {children}
      <span className={`absolute size-4 border-ink bg-white ${tailPos}`} style={tailStyle} aria-hidden />
    </div>
  );
}
