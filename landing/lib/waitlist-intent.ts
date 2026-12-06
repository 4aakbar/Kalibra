"use client";

import type { PlanId } from "./content";

/**
 * Tiny shared store so any CTA on the page can tell the waitlist form
 * which plan / section the visitor came from, then scroll + focus it.
 */
export type Intent = { plan: PlanId | ""; source: string; nonce: number };

let intent: Intent = { plan: "", source: "", nonce: 0 };
const listeners = new Set<(i: Intent) => void>();

export function getIntent() {
  return intent;
}

export function subscribeIntent(fn: (i: Intent) => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

export function goToWaitlist(source: string, plan: PlanId | "" = "") {
  intent = { plan, source, nonce: intent.nonce + 1 };
  listeners.forEach((fn) => fn(intent));
  const el = document.getElementById("waitlist");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    const url = plan ? `#waitlist?plan=${plan}` : "#waitlist";
    history.replaceState(null, "", url);
  }
}
