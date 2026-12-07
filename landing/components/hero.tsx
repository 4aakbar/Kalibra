"use client";

import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type Easing } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { HERO_CHECKS, KIBBY_TOUR } from "@/lib/content";
import { CheckCircle, EASE, SpeechBubble, WaitlistButton, catStyle, type Category } from "./ui";

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();
  const parallax = useTransform(scrollY, [0, 800], [0, -160]);
  const [kibbyOpen, setKibbyOpen] = useState(false);
  const [tourStep, setTourStep] = useState(0);
  // Last tour slide: the sun grows, the phones move further left and Kibby points at the waitlist button.
  const tourEnd = kibbyOpen && tourStep === TOUR_LAST;
  const [mobileEnd, setMobileEnd] = useState(false);

  const line = (i: number) => ({
    initial: { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, ease: EASE, delay: 0.12 + i * 0.12 },
  });

  return (
    <section
      id="top"
      ref={ref}
      className="relative overflow-hidden bg-[linear-gradient(180deg,#F1EEFF_0%,#F6F2FA_45%,#FFF9F0_100%)] pt-28 md:pt-36 short:md:pt-28 tiny:md:pt-24"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-5 pb-16 md:px-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-6 lg:pb-20 short:lg:pb-12 xl:px-0">
        <div className="relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-sun-soft px-4 py-1.5 text-[13px] font-medium text-ink sm:text-[14px]"
          >
            <span className="size-2 rounded-full bg-coral" />
            Coming soon 2027 · closed beta buat mahasiswa
          </motion.p>

          <h1 className="mt-5 short:mt-4 font-display text-[clamp(44px,min(6.4vw,10.5vh),84px)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
            <motion.span className="block" {...line(0)}>
              Ketik aja.
            </motion.span>
            <motion.span className="block" {...line(1)}>
              Kalibra yang
            </motion.span>
            <motion.span className="block text-brand" {...line(2)}>
              nyatet<span className="text-ink">.</span>
            </motion.span>
          </h1>

          <motion.p
            {...line(3)}
            className="mt-6 max-w-[560px] text-[17px] leading-[1.55] text-ink-700 md:text-[20px] short:mt-5 short:md:text-[18px]"
          >
            Asisten jadwal berbasis chat buat mahasiswa yang agendanya numpuk. Tulis{" "}
            <span className="font-semibold text-ink">“Rapat BEM Kamis jam 7 malam”</span> pakai bahasa
            sehari-hari, Kalibra ubah jadi jadwal di kalender lengkap dengan pengingat.
          </motion.p>

          <motion.div {...line(4)} className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4 short:mt-6">
            <WaitlistButton
              source="hero"
              className={`btn btn-primary !min-h-[52px] !px-8 ${tourEnd || mobileEnd ? "kibby-pointed" : ""}`}
            />
            <a href="#sehari" className="btn btn-soft !min-h-[52px] !px-8">
              Lihat cara kerja
            </a>
            <a href="#harga" className="link-grow ml-1 text-[15px]">
              Lihat harga <span className="arrow">→</span>
            </a>
          </motion.div>

          <motion.ul
            {...line(5)}
            className="mt-8 short:mt-6 flex max-w-[600px] flex-wrap gap-x-6 gap-y-3 text-[14px] text-ink-700"
          >
            {HERO_CHECKS.map((c) => (
              <li key={c} className="flex items-center gap-2">
                <CheckCircle />
                {c}
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Visual: scaled as one block so the composition stays intact.
            On desktop the empty strip left of the chat phone is pulled into the gap
            and the phones may bleed a little past the container on the right. */}
        <KibbyTourMobile onEnd={setMobileEnd} />
        <div className="mx-auto hidden h-[400px] w-[350px] sm:h-[512px] sm:w-[448px] lg:mx-0 lg:block lg:-ml-[45px] lg:-mr-[30px] lg:h-[488px] lg:w-[448px] xl:-ml-[56px] xl:-mr-[56px] xl:h-[610px] xl:w-[560px] micro:xl:-ml-[49px] micro:xl:h-[537px] micro:xl:w-[493px]">
          <div className="relative h-[640px] w-[560px] origin-top-left scale-[0.625] sm:scale-[0.8] xl:scale-100 micro:xl:scale-[0.88]">
            <motion.div
              style={reduce ? undefined : { y: parallax }}
              className="absolute left-[70px] top-[60px] size-[440px] rounded-full bg-lav/80"
              aria-hidden
            />
            <KibbyPeek
              open={kibbyOpen}
              step={tourStep}
              onStep={setTourStep}
              onToggle={() => {
                setKibbyOpen((o) => !o);
                setTourStep(0);
              }}
            />

            {/* Phones slide left when Kibby comes out of the sun */}
            <motion.div
              className="pointer-events-none absolute inset-0 z-10 [&>*]:pointer-events-auto"
              animate={{ x: kibbyOpen ? (tourEnd ? -150 : -90) : 0 }}
              transition={{ duration: reduce ? 0 : 0.6, ease: EASE }}
            >
            <motion.div
              initial={{ opacity: 0, y: 80, rotate: 10 }}
              animate={{ opacity: 1, y: 0, rotate: 6 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.35 }}
              className="absolute left-[262px] top-[66px]"
            >
              <div className="float-b">
                <CalendarPhone />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 80, rotate: 0 }}
              animate={{ opacity: 1, y: 0, rotate: -4 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
              className="absolute left-[56px] top-[18px]"
            >
              <div className="float-a">
                <ChatPhone />
              </div>
            </motion.div>

            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Kibby peeks out of the sun behind the calendar phone. Clicking (or Enter/Space)
 * grows the sun, slides the phones left and starts a short tour in Kibby's bubble:
 * every "Lanjut" shows the next line with a random new pose. On the last slide the
 * sun grows again and Kibby points at the waitlist button.
 * All coordinates are in the 560×640 hero composition.
 */
const HINT_VISIBLE_MS = 4000; // the "psst" hint stays about 4 seconds
const DEMO_DONE = "kalibra:hero-demo-done"; // fired once the chat demo in the phone finishes
const TOUR_LAST = KIBBY_TOUR.length; // index of the closing slide (after the tour lines)
const POSES = [
  "/kibby-melambai-hd.png",
  "/kibby-dadah-hd.png",
  "/kibby-hai-hd.png",
  "/kibby-merayakan-hd.png",
  "/kibby-mikir-hd.png",
];

function KibbyPeek({
  open,
  step,
  onStep,
  onToggle,
}: {
  open: boolean;
  step: number;
  onStep: (s: number) => void;
  onToggle: () => void;
}) {
  const reduce = useReducedMotion();
  // The sun sits behind the phones while Kibby peeks, and above them while Kibby is out.
  // It swaps layers at the top of an "up and over" arc, where it doesn't touch the phones.
  const [raised, setRaised] = useState(false);
  const [toggled, setToggled] = useState(false);
  // True right after a click on the sun: the move uses the up-and-over arc. Tour steps use a plain tween.
  const [arcing, setArcing] = useState(false);
  const [pose, setPose] = useState(0);
  const zTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(zTimer.current), []);
  // The "psst" hint shows up once the phone's chat demo is done, stays a few seconds, then goes away for good.
  const [hint, setHint] = useState(false);
  useEffect(() => {
    let hide: ReturnType<typeof setTimeout> | undefined;
    const show = () => {
      setHint(true);
      hide = setTimeout(() => setHint(false), HINT_VISIBLE_MS);
    };
    window.addEventListener(DEMO_DONE, show, { once: true });
    return () => {
      window.removeEventListener(DEMO_DONE, show);
      clearTimeout(hide);
    };
  }, []);
  // Below xl the composition is scaled down, so the big sun sits a bit further left to stay on screen.
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1279px)");
    const update = () => setNarrow(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  const openLeft = narrow ? 222 : 262;
  const endLeft = openLeft - 62;
  const end = open && step === TOUR_LAST;
  const t = (d: number, delay = 0) => ({ duration: reduce ? 0 : d, ease: EASE, delay: reduce ? 0 : delay });

  const ARC = 0.9; // seconds for the whole up-and-over move
  const PEAK = -70; // top of the arc: the small sun clears the calendar phone here
  const toggle = () => {
    const opening = !open;
    setToggled(true);
    setArcing(true);
    setPose(0);
    clearTimeout(zTimer.current);
    if (reduce) setRaised(opening);
    // Opening: rise behind the phones, then come to the front. Closing: the reverse.
    else zTimer.current = setTimeout(() => setRaised(opening), (opening ? 0.35 : 0.62) * ARC * 1000);
    onToggle();
  };
  const goTo = (next: number) => {
    setArcing(false);
    // A random pose that isn't the one on screen now.
    setPose((p) => (p + 1 + Math.floor(Math.random() * (POSES.length - 1))) % POSES.length);
    onStep(next);
  };

  const SUN_OPEN = { left: openLeft, top: 40, width: 330, height: 330 };
  const SUN_END = { left: endLeft, top: 20, width: 400, height: 400 };
  const KIB_OPEN = { left: 40, top: 46, width: 250, rotate: 0 };
  const KIB_END = { left: 55, top: 52, width: 290, rotate: 0 };
  const sun = !toggled
    ? { left: 440, top: 0, width: 120, height: 120 }
    : open && !arcing
      ? end
        ? SUN_END
        : SUN_OPEN
      : open
        ? { left: [440, 440, openLeft], top: [0, PEAK, 40], width: [120, 120, 330], height: [120, 120, 330] }
        // Closing starts from wherever the sun is now (it may be the bigger last-slide size).
        : { left: [null, 440, 440], top: [null, PEAK, 0], width: [null, 120, 120], height: [null, 120, 120] };
  const kib = !toggled
    ? { left: 18, top: 24, width: 92, rotate: -10 }
    : open && !arcing
      ? end
        ? KIB_END
        : KIB_OPEN
      : open
        ? { left: [18, 18, 40], top: [24, 24, 46], width: [92, 92, 250], rotate: [-10, -10, 0] }
        : { left: [null, 18, 18], top: [null, 24, 24], width: [null, 92, 92], rotate: [null, -10, -10] };
  const arc = reduce
    ? { duration: 0 }
    : arcing
      ? { duration: ARC, times: open ? [0, 0.35, 1] : [0, 0.62, 1], ease: ["easeOut", "easeInOut"] as Easing[] }
      : { duration: 0.6, ease: EASE };

  const sunBox = end ? SUN_END : SUN_OPEN;
  const BUBBLE_W = 280;
  const sunCenter = sunBox.left + sunBox.width / 2;
  // Keep the bubble (and the arrow right of it) inside the screen on smaller laptops.
  const bubbleLeft = Math.min(sunCenter - BUBBLE_W / 2, 505 - BUBBLE_W);
  const bubbleTop = sunBox.top + sunBox.height + 14;

  return (
    <>
      <motion.button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        aria-controls="kibby-hello"
        aria-label={open ? "Sembunyiin Kibby lagi" : "Kenalan sama Kibby, maskot Kalibra"}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1, ...sun }}
        transition={{ ...arc, opacity: t(0.4, 0.5), scale: t(0.5, 0.5) }}
        style={{ borderRadius: "50%" }}
        className={`group absolute cursor-pointer overflow-hidden rounded-full bg-sun outline-offset-4 focus-visible:outline-[3px] focus-visible:outline-brand ${
          raised ? "z-20" : "z-0"
        }`}
      >
        <motion.span className="absolute block" animate={kib} transition={arc}>
          <span
            className={`relative block aspect-[250/270] ${open || reduce ? "" : "kibby-peek"}`}
          >
            <AnimatePresence initial={false}>
              <motion.span
                key={POSES[pose]}
                className="absolute inset-0 block"
                initial={{ opacity: 0, scale: 0.85, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, transition: { duration: reduce ? 0 : 0.15 } }}
                transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 20 }}
              >
                <Image
                  src={POSES[pose]}
                  alt=""
                  fill
                  sizes="290px"
                  className="object-contain object-bottom transition-transform duration-300 group-hover:-translate-y-1"
                  priority={pose === 0}
                />
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.span>
      </motion.button>

      {/* Hint chip, up and to the right of Kibby's head, with a tail pointing at Kibby */}
      <AnimatePresence>
        {!open && hint && (
          <motion.button
            type="button"
            tabIndex={-1}
            aria-hidden
            onClick={toggle}
            initial={{ opacity: 0, y: 8, scale: 0.8, rotate: 4 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 4 }}
            exit={{ opacity: 0, y: -6, scale: 0.9, transition: t(0.3) }}
            transition={t(0.4, 0.3)}
            className="absolute right-[-6px] top-[-58px] z-30 w-max origin-bottom-left sm:top-[-50px] xl:right-[30px] xl:top-[-40px] min-[1400px]:left-[484px] min-[1400px]:right-auto min-[1400px]:top-[-36px] cursor-pointer whitespace-nowrap rounded-full bg-ink px-4 py-2 text-[19px] font-semibold text-white shadow-hard sm:px-3 sm:py-1.5 sm:text-[16px] xl:px-2.5 xl:py-1 xl:text-[13px]"
          >
            <span className={reduce ? "" : "chip-nudge inline-block"}>psst… klik aku</span>
            <span
              className="absolute -bottom-[6px] left-5 size-3 rotate-45 rounded-[2px] bg-ink"
              aria-hidden
            />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Kibby's tour bubble under the sun */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="kibby-hello"
            initial={{ opacity: 0, y: -8, scale: 0.9, left: bubbleLeft, top: bubbleTop }}
            animate={{ opacity: 1, y: 0, scale: 1, left: bubbleLeft, top: bubbleTop }}
            exit={{ opacity: 0, transition: t(0.15) }}
            transition={
              reduce
                ? { duration: 0 }
                : {
                    opacity: { duration: 0.2, delay: arcing ? 0.45 : 0 },
                    y: { type: "spring", stiffness: 380, damping: 18, delay: arcing ? 0.45 : 0 },
                    scale: { type: "spring", stiffness: 380, damping: 18, delay: arcing ? 0.45 : 0 },
                    left: { duration: 0.6, ease: EASE },
                    top: { duration: 0.6, ease: EASE },
                  }
            }
            style={{ width: BUBBLE_W }}
            className="absolute z-30 origin-top"
          >
            <SpeechBubble
              tail="top"
              tailStyle={{ left: sunCenter - bubbleLeft, marginLeft: -8 }}
              className="text-[20px]! sm:text-[16px]! xl:text-[13px]! !px-4 !py-3"
            >
              <div aria-live="polite">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={step}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: reduce ? 0 : 0.16 }}
                  >
                    <TourText step={step} />
                  </motion.p>
                </AnimatePresence>
              </div>

              <span className="sr-only">
                Slide {step + 1} dari {TOUR_LAST + 1}
              </span>
            </SpeechBubble>

            {/* Back / next arrows beside the bubble */}
            <TourArrow dir="prev" hidden={step === 0} onClick={() => goTo(step - 1)} />
            <TourArrow
              dir="next"
              label={end ? "Selesai, sembunyiin Kibby lagi" : "Lanjut"}
              onClick={() => (end ? toggle() : goTo(step + 1))}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** One line of Kibby's tour (or the closing line that points at the waitlist button). */
function TourText({ step }: { step: number }) {
  const line = KIBBY_TOUR[step];
  if (line) {
    return (
      <>
        {line.text}
        {line.ex && <em className="font-semibold text-brand">“{line.ex}”</em>}
        {line.after}
      </>
    );
  }
  return (
    <>
      Mau nyobain duluan bareng aku? Tombol <span className="text-brand">Gabung waitlist</span> ada di{" "}
      <span className="lg:hidden">atas</span>
      <span className="hidden lg:inline">sebelah kiri</span> ya! <span className="lg:hidden">👆</span>
      <span className="hidden lg:inline">👈</span>
    </>
  );
}

/**
 * Phones get no phone mockups: Kibby is already out of the sun and the tour runs right away.
 * The last "next" starts the tour over.
 */
function KibbyTourMobile({ onEnd }: { onEnd: (end: boolean) => void }) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [pose, setPose] = useState(0);
  const end = step === TOUR_LAST;
  const goTo = (next: number) => {
    setPose((p) => (p + 1 + Math.floor(Math.random() * (POSES.length - 1))) % POSES.length);
    setStep(next);
    onEnd(next === TOUR_LAST);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduce ? 0 : 0.6, ease: EASE, delay: reduce ? 0 : 0.5 }}
      className="relative mx-auto w-full max-w-[420px] lg:hidden"
    >
      <motion.div
        animate={{ scale: end ? 1.1 : 1 }}
        transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
        className="relative mx-auto size-[240px] overflow-hidden rounded-full bg-sun sm:size-[280px]"
      >
        <span className="absolute left-[12%] top-[14%] block aspect-[250/270] w-[76%]">
          <AnimatePresence initial={false}>
            <motion.span
              key={POSES[pose]}
              className="absolute inset-0 block"
              initial={{ opacity: 0, scale: 0.85, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, transition: { duration: reduce ? 0 : 0.15 } }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 320, damping: 20 }}
            >
              <Image
                src={POSES[pose]}
                alt={pose === 0 ? "Kibby, maskot Kalibra" : ""}
                fill
                sizes="220px"
                className="object-contain object-bottom"
              />
            </motion.span>
          </AnimatePresence>
        </span>
      </motion.div>

      <div className="relative mx-12 mt-6">
        <SpeechBubble tail="top" className="!px-4 !py-3 !text-[15px] !leading-[1.5]">
          <div aria-live="polite" className="min-h-[4.5em]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={step}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: reduce ? 0 : 0.16 }}
              >
                <TourText step={step} />
              </motion.p>
            </AnimatePresence>
          </div>
          <span className="sr-only">
            Slide {step + 1} dari {TOUR_LAST + 1}
          </span>
        </SpeechBubble>
        <TourArrow flat dir="prev" hidden={step === 0} onClick={() => goTo(step - 1)} />
        <TourArrow
          flat
          dir="next"
          label={end ? "Ulang tur Kibby dari awal" : "Lanjut"}
          onClick={() => goTo(end ? 0 : step + 1)}
        />
      </div>
    </motion.div>
  );
}

function TourArrow({
  dir,
  label,
  hidden = false,
  flat = false,
  onClick,
}: {
  dir: "prev" | "next";
  label?: string;
  hidden?: boolean;
  /** Unscaled layout (phones): fixed size instead of sizes that compensate for the scaled hero composition. */
  flat?: boolean;
  onClick: () => void;
}) {
  const size = flat ? "size-10" : "size-[52px] sm:size-[44px] xl:size-[36px]";
  const pos = flat
    ? dir === "prev"
      ? "-left-12"
      : "-right-12"
    : dir === "prev"
      ? "-left-[64px] sm:-left-[52px] xl:-left-[44px]"
      : "-right-[64px] sm:-right-[52px] xl:-right-[44px]";
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label ?? (dir === "prev" ? "Sebelumnya" : "Lanjut")}
      tabIndex={hidden ? -1 : 0}
      aria-hidden={hidden || undefined}
      className={`absolute top-1/2 grid ${size} ${pos} -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/70 text-ink/60 shadow-[0_2px_10px_rgba(27,23,64,0.12)] backdrop-blur-sm transition-[opacity,color,background-color] duration-200 hover:bg-white/90 hover:text-brand focus-visible:outline-[3px] focus-visible:outline-brand ${hidden ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <svg viewBox="0 0 20 20" className="size-1/2" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {dir === "prev" ? <path d="M12.5 4.5 7 10l5.5 5.5" /> : <path d="M7.5 4.5 13 10l-5.5 5.5" />}
      </svg>
    </button>
  );
}

/* ---------------- Phones ---------------- */

function PhoneShell({
  w,
  h,
  children,
}: {
  w: number;
  h: number;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{ width: w, height: h }}
      className="relative overflow-hidden rounded-[42px] border-[3px] border-ink bg-paper shadow-[8px_8px_0_#1B1740]"
    >
      <div className="flex items-center justify-between px-6 pt-3.5 text-[12px] font-semibold text-ink">
        <span>9:41</span>
        <span className="flex items-center gap-1" aria-hidden>
          <span className="flex items-end gap-[2px]">
            {[4, 6, 8, 10].map((hh) => (
              <span key={hh} style={{ height: hh }} className="w-[3px] rounded-sm bg-ink" />
            ))}
          </span>
          <span className="ml-1 h-[10px] w-[20px] rounded-[3px] border-[1.5px] border-ink p-[1px]">
            <span className="block h-full w-3/4 rounded-[1px] bg-ink" />
          </span>
        </span>
      </div>
      {children}
    </div>
  );
}

function TabBar({ active }: { active: "Kalender" | "Chat" }) {
  return (
    <div className="absolute inset-x-3 bottom-3 flex items-end justify-around rounded-[22px] border border-line bg-white px-2 pb-2 pt-1.5 text-[10.5px] text-ink-500">
      <span className={`flex flex-col items-center gap-0.5 ${active === "Kalender" ? "font-semibold text-brand" : ""}`}>
        <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <rect x="3" y="4.5" width="14" height="12" rx="3" />
          <path d="M3 8.5h14M7 3v3M13 3v3" strokeLinecap="round" />
        </svg>
        Kalender
      </span>
      <span className="-mt-5 flex flex-col items-center gap-0.5 font-semibold text-brand">
        <span className="grid size-10 place-items-center rounded-full border-[3px] border-sun bg-brand text-white">
          <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
            <path d="M10 3.5c3.9 0 6.5 2.6 6.5 6s-2.6 6-6.5 6c-.9 0-1.8-.1-2.6-.4L4 16.2l.9-3A5.8 5.8 0 0 1 3.5 9.5c0-3.4 2.6-6 6.5-6z" strokeLinejoin="round" />
          </svg>
        </span>
        Chat
      </span>
      <span className="relative flex flex-col items-center gap-0.5">
        <svg viewBox="0 0 20 20" className="size-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M5 17V3.5M5 4h9l-2 3.2L14 10.5H5" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
        <span className="absolute -right-1 -top-1 grid size-3.5 place-items-center rounded-full bg-coral text-[8px] font-bold text-white">
          2
        </span>
        Deadline
      </span>
    </div>
  );
}

const MSG1 = "Rapat BEM Kamis jam 3 sore";
const MSG2 = "di ruang 2.2304 gedung baru, sampai jam 5";

/** 0 blank · 1 typing1 · 2 dots · 3 kibby ask · 4 typing2 · 5 dots · 6 kibby draft · 7 draft card · 8 saved */
function useChatDemo() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(8);
  const [typed, setTyped] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const done = () => window.dispatchEvent(new Event(DEMO_DONE));
    if (reduce) {
      // No demo to wait for: let the hint appear after the phones land.
      const id = setTimeout(done, 1200);
      return () => clearTimeout(id);
    }
    let cancelled = false;
    const wait = (ms: number) =>
      new Promise<void>((res) => {
        const tick = () => {
          // Pause while the tab is hidden.
          if (document.hidden) {
            timer.current = setTimeout(tick, 400);
            return;
          }
          timer.current = setTimeout(res, ms);
        };
        tick();
      });
    const typeOut = async (text: string) => {
      for (let i = 1; i <= text.length && !cancelled; i++) {
        setTyped(i);
        await wait(30);
      }
    };
    // Plays once when the page opens, then stays on the saved draft.
    (async () => {
      await wait(900);
      setPhase(0);
      setTyped(0);
      await wait(500);
      setPhase(1);
      await typeOut(MSG1);
      if (cancelled) return;
      await wait(250);
      setPhase(2);
      await wait(600);
      setPhase(3);
      await wait(1000);
      setTyped(0);
      setPhase(4);
      await typeOut(MSG2);
      if (cancelled) return;
      await wait(250);
      setPhase(5);
      await wait(600);
      setPhase(6);
      await wait(450);
      setPhase(7);
      await wait(1500);
      if (cancelled) return;
      setPhase(8);
      done();
    })();
    return () => {
      cancelled = true;
      if (timer.current) clearTimeout(timer.current);
    };
  }, [reduce]);

  return { phase, typed };
}

function UserBubble({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="ml-auto max-w-[200px] rounded-[16px] rounded-br-[5px] bg-brand px-3 py-2 text-[11.5px] leading-snug text-white"
    >
      {children}
    </motion.div>
  );
}

function BotBubble({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-[200px] rounded-[16px] rounded-bl-[5px] border border-line bg-white px-3 py-2 text-[11.5px] leading-snug text-ink"
    >
      {children}
    </motion.div>
  );
}

function ChatPhone() {
  const { phase, typed } = useChatDemo();
  const saved = phase >= 8;

  return (
    <div className="relative">
      <PhoneShell w={304} h={591}>
        <div className="flex items-center gap-2.5 border-b border-line px-4 pb-3 pt-3">
          <span className="grid size-8 place-items-center rounded-[10px] bg-brand text-white">
            <svg viewBox="0 0 20 20" className="size-4" fill="currentColor" aria-hidden>
              <path d="M10 2l1.6 4.4L16 8l-4.4 1.6L10 14l-1.6-4.4L4 8l4.4-1.6zM15.5 12.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" />
            </svg>
          </span>
          <div className="flex-1">
            <p className="text-[13px] font-bold leading-tight text-ink">Kalibra</p>
            <p className="flex items-center gap-1 text-[10px] text-ink-500">
              <span className="size-1.5 rounded-full bg-mint" /> Asisten jadwalmu · online
            </p>
          </div>
          <span className="grid size-8 place-items-center rounded-[10px] border-2 border-ink bg-sun text-[10px] font-bold">
            AA
          </span>
        </div>

        <div
          className="flex h-[388px] flex-col justify-end gap-2 overflow-hidden px-3.5 pb-2"
          aria-label="Contoh percakapan: pengguna mengetik jadwal, Kalibra membuat draf"
          role="img"
        >
          {phase >= 1 && <UserBubble>{phase === 1 ? MSG1.slice(0, typed) : MSG1}</UserBubble>}
          {phase >= 3 && <BotBubble>Oke! Di mana, dan selesai jam berapa?</BotBubble>}
          {phase >= 4 && <UserBubble>{phase === 4 ? MSG2.slice(0, typed) : MSG2}</UserBubble>}
          {phase >= 6 && <BotBubble>Sip, ini drafnya. Cek dulu sebelum aku simpan ya:</BotBubble>}
          {(phase === 2 || phase === 5) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex w-fit items-center gap-1 rounded-[14px] rounded-bl-[5px] border border-line bg-white px-3 py-2.5"
              aria-label="Kibby lagi ngetik"
            >
              {[0, 1, 2].map((i) => (
                <span key={i} style={{ animationDelay: `${i * 0.15}s` }} className="typing-dot size-1.5 rounded-full bg-ink-500" />
              ))}
            </motion.div>
          )}
          {phase >= 7 && <DraftCard saved={saved} />}
          {phase >= 7 && (
            <p className="text-center text-[9.5px] text-ink-500">Tidak ada yang tersimpan sebelum kamu tekan Simpan.</p>
          )}
        </div>

        <div className="mx-3.5 flex items-center gap-2 rounded-full border-[1.5px] border-ink bg-white py-1.5 pl-4 pr-1.5">
          <span className="flex-1 text-[11px] text-ink-500">Ketik jadwalmu…</span>
          <span className="grid size-7 place-items-center rounded-full bg-brand text-white">
            <svg viewBox="0 0 16 16" className="size-3.5" fill="currentColor" aria-hidden>
              <path d="M2 8l11-5-3.5 12L7.5 9.2z" />
            </svg>
          </span>
        </div>
        <TabBar active="Chat" />
      </PhoneShell>

      {/* Reminder sticker, slides in like a notification after saving */}
      <AnimatePresence>
        {saved && (
          <motion.div
            key="sticker"
            initial={{ opacity: 0, x: 60, rotate: 0 }}
            animate={{ opacity: 1, x: 0, rotate: [0, -2, 2, -1, 3] }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="absolute -right-[180px] top-[504px] w-[195px] rounded-[14px] border-2 border-ink bg-coral px-4 py-2.5 text-white shadow-hard"
            style={{ rotate: 3 }}
          >
            <p className="text-[11px] font-bold tracking-[0.06em]">PENGINGAT · 1 JAM LAGI</p>
            <p className="font-display text-[19px] font-bold leading-tight">Rapat BEM, R. 2.2304</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DraftCard({ saved }: { saved: boolean }) {
  const row = (icon: React.ReactNode, text: string) => (
    <p className="flex items-center gap-2 text-[11px] text-ink-700">
      <span className="text-ink">{icon}</span>
      {text}
    </p>
  );
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, ease: EASE }}
      className="mx-auto w-[236px] rounded-[16px] border-2 border-brand bg-white p-3.5 shadow-[3px_3px_0_#3B2BD0]"
    >
      <p className="flex items-center gap-1 text-[9px] font-bold tracking-[0.08em] text-brand">✦ DRAF JADWAL</p>
      <p className="mt-1.5 font-display text-[16px] font-bold text-ink">Rapat BEM Fasilkom</p>
      <div className="mt-2 space-y-1.5">
        {row("▢", "Kamis, 5 November 2026")}
        {row("◷", "15.00 – 17.00")}
        {row("⌖", "Ruang 2.2304, Gedung Baru")}
        {row("♪", "Ingatkan 1 jam sebelumnya")}
      </div>
      <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-sun-soft px-2 py-0.5 text-[10px] font-medium">
        <span className="size-1.5 rounded-full bg-sun" />
        Organisasi
      </span>
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        <span className="grid h-8 place-items-center rounded-full bg-lav text-[11px] font-semibold text-brand">Edit</span>
        <motion.span
          animate={saved ? { scale: [1, 1.08, 1] } : { scale: 1 }}
          transition={{ duration: 0.5 }}
          className={`grid h-8 place-items-center rounded-full text-[11px] font-semibold text-white transition-colors ${
            saved ? "bg-mint" : "bg-brand"
          }`}
        >
          {saved ? "Tersimpan ✓" : "Simpan"}
        </motion.span>
      </div>
    </motion.div>
  );
}

const CAL_EVENTS: { d: number; s: number; e: number; t: string; c: Category }[] = [
  { d: 0, s: 8, e: 10, t: "BasDat", c: "Kuliah" },
  { d: 0, s: 13, e: 15, t: "Magang", c: "Magang" },
  { d: 1, s: 9, e: 11, t: "PPD", c: "Kuliah" },
  { d: 1, s: 15.5, e: 17, t: "Gym", c: "Pribadi" },
  { d: 2, s: 8, e: 9, t: "Kuis Alin", c: "Tugas" },
  { d: 2, s: 10, e: 12, t: "Magang", c: "Magang" },
  { d: 3, s: 10, e: 12, t: "SDA", c: "Kuliah" },
  { d: 3, s: 15, e: 17, t: "Rapat BEM", c: "Organisasi" },
  { d: 4, s: 8, e: 10, t: "BasDat", c: "Kuliah" },
  { d: 4, s: 10.5, e: 14, t: "Panitia", c: "Organisasi" },
  { d: 4, s: 15, e: 16, t: "Daily", c: "Magang" },
  { d: 6, s: 16, e: 17.5, t: "Futsal", c: "Pribadi" },
];

function CalendarPhone() {
  const days = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
  const HOUR = 24;
  const START = 7;
  return (
    <PhoneShell w={277} h={524}>
      <div className="px-4 pt-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[8.5px] font-bold tracking-[0.08em] text-ink-500">KALENDER · 2026</p>
            <p className="font-display text-[19px] font-bold leading-tight">November</p>
          </div>
          <span className="grid size-7 place-items-center rounded-[8px] border-2 border-ink bg-sun text-[9px] font-bold">AA</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 rounded-full bg-line/70 p-0.5 text-center text-[10px] font-medium">
          <span className="py-1">Hari</span>
          <span className="rounded-full bg-ink py-1 text-white">Minggu</span>
          <span className="py-1">Bulan</span>
        </div>
        <div className="mt-2.5 grid grid-cols-7 text-center">
          {days.map((d, i) => (
            <div key={d} className={`mx-auto rounded-[9px] px-1 py-1 ${i === 3 ? "bg-brand text-white" : ""}`}>
              <p className={`text-[8.5px] ${i === 3 ? "text-white/80" : "text-ink-500"}`}>{d}</p>
              <p className="text-[12px] font-bold">{i + 2}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative mx-2 mt-2 h-[312px] overflow-hidden" aria-hidden>
        {Array.from({ length: 13 }).map((_, i) => (
          <div key={i} style={{ top: i * HOUR }} className="absolute inset-x-0 flex items-center gap-1">
            <span className="w-6 text-[7.5px] text-ink-500">{String(START + i).padStart(2, "0")}.00</span>
            <span className="h-px flex-1 bg-line" />
          </div>
        ))}
        <div className="absolute bottom-0 left-[28px] right-0 top-0 grid grid-cols-7">
          {days.map((_, d) => (
            <div key={d} className={`relative ${d === 3 ? "bg-brand/5" : ""}`}>
              {CAL_EVENTS.filter((ev) => ev.d === d).map((ev) => {
                const s = catStyle(ev.c);
                return (
                  <span
                    key={ev.t + ev.s}
                    style={{ top: (ev.s - START) * HOUR + 4, height: (ev.e - ev.s) * HOUR - 2 }}
                    className={`absolute inset-x-[2px] overflow-hidden rounded-[5px] border-l-2 ${s.bg} px-[3px] py-[2px] text-[7px] font-semibold leading-tight text-ink`}
                  >
                    <span className={`absolute inset-y-0 left-0 w-[2px] ${s.bar}`} />
                    {ev.t}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
        <div style={{ top: 6.3 * HOUR }} className="absolute left-[28px] right-0 flex items-center">
          <span className="size-1.5 rounded-full bg-coral" />
          <span className="h-[1.5px] flex-1 bg-coral" />
        </div>
      </div>
      <TabBar active="Kalender" />
    </PhoneShell>
  );
}
