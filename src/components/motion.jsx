/* eslint-disable react-refresh/only-export-components */
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { site } from "../content";
import { SplitWords, cx } from "./ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Scroll-driven and pointer-driven motion. Everything here is skipped when
// the visitor prefers reduced motion, and pointer effects only run on
// devices with a real cursor.

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

/** Inertia scrolling, kept in step with ScrollTrigger. Native on touch. */
export function useSmoothScroll() {
  useEffect(() => {
    if (!window.matchMedia(MOTION_OK).matches) return;

    const lenis = new Lenis({ duration: 1.05, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Fonts change line breaks, which changes every trigger position.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
}

// The loader is a feed being scrolled: columns of ads fly past, slow down,
// and one of them stops the scroll. That ad turns lime and scales to fill
// the screen. Odd columns run upward, even ones downward.
const COLUMNS = [
  { travel: 6, duration: 1.15 },
  { travel: 8, duration: 1.3 },
  { travel: 7, duration: 1.22 },
  { travel: 9, duration: 1.4 },
  { travel: 7, duration: 1.27 },
  { travel: 8, duration: 1.3 },
  { travel: 6, duration: 1.15 },
];
const MID = 3; // the column the winning ad sits in
const TILES = 20; // ads per column
const EDGE = 5; // spare ads kept beyond the resting one, so no column runs dry
const STOP = 1.4; // seconds until the feed is still
const HOLD = 1.6; // seconds the winning ad's readings stay up before it scales
const FLOOD = STOP + HOLD;

/** When the loader's curtain starts to clear; the hero times its entrance to this. */
export const INTRO_MS = Math.round((FLOOD + 1) * 1000);
// Where each column comes to rest, in ad-heights off centre, so the feed reads
// as a staggered wall instead of a grid. Then which wireframe each column starts on.
const OFFSET = [0.42, -0.22, 0.3, 0, -0.3, 0.22, -0.42];
const FIRST_AD = [0, 2, 1, 3, 0, 2, 1];
// The winning ad's readings. A different one leads on each load, counted up
// large, with the next two listed under it. Edit these to match real results.
const READINGS = [
  { label: "ROAS", value: 4.2, decimals: 1, suffix: "x" },
  { label: "Hook rate", value: 38, suffix: "%" },
  { label: "CPA", value: 14, prefix: "$" },
  { label: "CTR", value: 4.6, decimals: 1, suffix: "%" },
  { label: "Hold rate", value: 61, suffix: "%" },
];
const reading = ({ prefix = "", suffix = "", decimals = 0 }, value) => `${prefix}${value.toFixed(decimals)}${suffix}`;
const pickWin = () => {
  const lead = Math.floor(Math.random() * READINGS.length);
  return {
    hook: String(1 + Math.floor(Math.random() * 12)).padStart(2, "0"),
    lead: READINGS[lead],
    rest: [1, 2].map((n) => READINGS[(lead + n) % READINGS.length]),
  };
};
const upward = (col) => col % 2 === 1;
const restingTile = (col) => (upward(col) ? TILES - 1 - EDGE : EDGE);

/** Opening loader: runs once on first paint, then unmounts. */
export function Intro() {
  const [done, setDone] = useState(() => typeof window === "undefined" || !window.matchMedia(MOTION_OK).matches);
  const root = useRef(null);
  const [win] = useState(pickWin);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const q = gsap.utils.selector(el);
      const feed = q(".intro-feed")[0];
      const winner = q(".feed-win")[0];
      const flood = q(".intro-flood")[0];
      const count = q(".intro-count")[0];
      const status = q(".intro-status")[0];
      const focus = q(".intro-focus")[0];
      const middle = el.clientHeight / 2;
      // How far the winning ad grows so its readings are easy to read: about a
      // fifth of the screen wide, but never taller than half the screen.
      const wide = Math.min(Math.max(el.clientWidth * 0.2, 190), 300, (el.clientHeight * 0.52) / 1.25);
      const grow = Math.max(1.08, wide / winner.offsetWidth);

      const tl = gsap.timeline({ defaults: { ease: "power3.out" }, onComplete: () => setDone(true) });

      // The feed flies past at an angle, then slows and squares up.
      tl.from(q(".intro-chrome"), { opacity: 0, y: 10, duration: 0.5, stagger: 0.06 }, 0);
      tl.fromTo(feed, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "none" }, 0);
      tl.fromTo(feed, { rotate: -8, scale: 1.3 }, { rotate: 0, scale: 1, duration: STOP, ease: "power3.out" }, 0);
      q(".intro-strip").forEach((strip, col) => {
        const tiles = strip.children;
        const step = tiles[1].offsetTop - tiles[0].offsetTop;
        const resting = tiles[restingTile(col)];
        const rest = middle - (resting.offsetTop + resting.offsetHeight / 2) + OFFSET[col] * step;
        const from = rest + (upward(col) ? 1 : -1) * COLUMNS[col].travel * step;
        // The winning column overshoots a touch and settles, like a thumb catching it.
        const ease = col === MID ? "back.out(1.15)" : "power3.out";
        tl.fromTo(strip, { y: from }, { y: rest, duration: COLUMNS[col].duration, ease }, 0);
      });

      // A viewfinder waits in the middle of the screen for the ad that will stop it.
      tl.fromTo(focus, { scale: 1.7, opacity: 0 }, { scale: 1.38, opacity: 1, duration: 0.6 }, 0.15);

      const progress = { v: 0 };
      tl.to(
        progress,
        {
          v: 100,
          duration: STOP - 0.1,
          ease: "power2.out",
          onUpdate: () => (count.textContent = String(Math.round(progress.v)).padStart(2, "0")),
        },
        0.1,
      );
      tl.to(q(".intro-progress"), { scaleX: 1, duration: STOP - 0.1, ease: "power2.out" }, 0.1);

      // One ad stops the scroll.
      tl.call(
        () => {
          status.textContent = "Scroll stopped";
          winner.classList.add("is-winner");
        },
        null,
        STOP,
      );
      // Colour changes run here rather than as CSS transitions, so they stay in
      // step with the rest of the timeline.
      tl.to(q(".feed-tile:not(.feed-win)"), { opacity: 0.22, duration: 0.45, ease: "power1.out" }, STOP);
      // The other ads are dim now, so the top and bottom shade can go. On a short
      // phone it would otherwise darken the lower edge of the winning ad.
      tl.to(q(".intro-shade"), { opacity: 0, duration: 0.3, ease: "none" }, STOP);
      tl.to(focus, { color: "#cbf902", duration: 0.2, ease: "none" }, STOP);
      tl.to(
        winner,
        {
          backgroundColor: "#cbf902",
          borderColor: "#cbf902",
          boxShadow: "0 0 90px -6px rgba(203, 249, 2, 0.6)",
          duration: 0.25,
          ease: "none",
        },
        STOP,
      );
      tl.to(q(".feed-win-face"), { opacity: 1, duration: 0.2, ease: "none" }, STOP + 0.05);
      tl.to(winner, { scale: grow, duration: 0.55, ease: "back.out(1.8)" }, STOP);
      tl.to(focus, { scale: grow * 1.1, duration: 0.5, ease: "back.out(2.2)" }, STOP);

      // Its readings come in: the lead one counts up, the others follow.
      const figure = q(".feed-win-figure")[0];
      const lead = { v: 0 };
      tl.to(
        lead,
        { v: win.lead.value, duration: 0.7, ease: "power2.out", onUpdate: () => (figure.textContent = reading(win.lead, lead.v)) },
        STOP + 0.1,
      );
      tl.from(q(".feed-win-row"), { opacity: 0, y: 6, duration: 0.35, stagger: 0.12 }, STOP + 0.45);
      tl.call(() => (status.textContent = "Winner found"), null, STOP + 0.8);
      tl.fromTo(
        q(".feed-ring"),
        { opacity: 0.9, scale: 1 },
        { opacity: 0, scale: 1.45, duration: 0.65, ease: "power2.out", immediateRender: false },
        STOP,
      );

      // It scales: lime grows out of that ad until it fills the screen.
      const box = { t: 0, r: 0, b: 0, l: 0, rad: 0 };
      const clip = () => {
        flood.style.clipPath = `inset(${box.t}px ${box.r}px ${box.b}px ${box.l}px round ${box.rad}px)`;
      };
      tl.call(
        () => {
          const r = winner.getBoundingClientRect();
          const frame = el.getBoundingClientRect();
          Object.assign(box, {
            t: r.top - frame.top,
            r: frame.right - r.right,
            b: frame.bottom - r.bottom,
            l: r.left - frame.left,
            rad: (parseFloat(getComputedStyle(winner).borderTopLeftRadius) || 0) * grow,
          });
          clip();
        },
        null,
        FLOOD,
      );
      tl.to(box, { t: 0, r: 0, b: 0, l: 0, rad: 0, duration: 0.6, ease: "expo.inOut", onUpdate: clip }, FLOOD);
      tl.from(
        q(".intro-name .split-word > span"),
        { yPercent: 115, rotate: 4, duration: 0.8, ease: "expo.out", stagger: 0.07 },
        FLOOD + 0.22,
      );
      tl.from(q(".intro-flood-note"), { opacity: 0, y: 8, duration: 0.5, stagger: 0.08 }, FLOOD + 0.34);

      // Lime now covers everything, so drop what is behind it and lift it away.
      tl.set(q(".intro-stage"), { autoAlpha: 0 }, FLOOD + 0.62);
      tl.set(el, { backgroundColor: "transparent", pointerEvents: "none" }, FLOOD + 0.62);
      const LIFT = FLOOD + 0.82;
      tl.to(flood, { yPercent: -100, duration: 0.85, ease: "expo.inOut" }, LIFT);
      tl.to(q(".intro-flood-inner"), { yPercent: 30, duration: 0.85, ease: "expo.inOut" }, LIFT);
    },
    { scope: root },
  );

  if (done) return null;
  return (
    <div ref={root} className="intro" aria-hidden="true">
      <div className="intro-stage">
        <div className="intro-feed">
          {COLUMNS.map((_, col) => (
            <div key={col} className="intro-col">
              <div className="intro-strip">
                {Array.from({ length: TILES }, (_, i) =>
                  col === MID && i === restingTile(col) ? (
                    <div key={i} className="feed-tile feed-win">
                      <span className="feed-ring" />
                      <div className="feed-win-face">
                        <div className="flex items-center justify-between gap-[4cqw]">
                          <span className="feed-win-label">Hook {win.hook}</span>
                          <span className="feed-win-label">Winner</span>
                        </div>
                        <div>
                          <p className="figure feed-win-figure">{reading(win.lead, win.lead.value)}</p>
                          <span className="feed-win-label">{win.lead.label}</span>
                        </div>
                        <div>
                          {win.rest.map((r) => (
                            <p key={r.label} className="feed-win-row">
                              <span>{r.label}</span>
                              <span>{reading(r, r.value)}</span>
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div key={i} className={`feed-tile feed-${(i + FIRST_AD[col]) % 4}`} />
                  ),
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="intro-shade" />
        <div className="intro-focus">
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="intro-chrome relative flex items-center justify-between gap-4">
          <p className="label whitespace-nowrap text-white/85">{site.name}</p>
          <p className="label whitespace-nowrap text-white/70">
            <span className="max-[380px]:hidden">Thumb-stop </span>test <span className="text-acid">001</span>
          </p>
        </div>

        <div className="intro-chrome relative mt-auto">
          <div className="flex items-end justify-between gap-4">
            <p className="label flex items-center gap-2.5 pb-1 text-white/85">
              <span className="inline-block size-1.5 animate-pulse-dot rounded-full bg-acid" />
              <span className="intro-status">Scrolling the feed</span>
            </p>
            <p className="intro-counter figure">
              <span className="intro-count">00</span>
              <span className="intro-percent">%</span>
            </p>
          </div>
          <div className="mt-3 h-px bg-white/15">
            <div className="intro-progress h-full bg-acid" />
          </div>
        </div>
      </div>

      <div className="intro-flood">
        <div className="intro-flood-inner">
          <p className="intro-flood-note font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-black/65">
            Winner, scaled
          </p>
          <p className="intro-name display">
            <SplitWords text={site.name} />
          </p>
          <p className="intro-flood-note font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-black/65">
            {site.role}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * A label that follows the pointer over anything marked data-cursor="…",
 * e.g. "Pick" on the split-test ads. The system cursor stays as it is.
 */
export function Cursor() {
  const ref = useRef(null);
  const [label, setLabel] = useState("");

  useGSAP(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();
    mm.add(FINE_POINTER, () => {
      const x = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });
      const move = (e) => {
        x(e.clientX);
        y(e.clientY);
        const target = e.target instanceof Element ? e.target.closest("[data-cursor]") : null;
        setLabel(target && !target.disabled ? target.dataset.cursor : "");
      };
      const leave = () => setLabel("");
      window.addEventListener("pointermove", move, { passive: true });
      document.documentElement.addEventListener("pointerleave", leave);
      return () => {
        window.removeEventListener("pointermove", move);
        document.documentElement.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  });

  return (
    <div ref={ref} className="pointer-events-none fixed left-0 top-0 z-[70]" aria-hidden="true">
      <div
        className={cx(
          "grid size-[4.5rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-acid font-mono text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-black transition-[scale,opacity] duration-300 ease-out",
          label ? "scale-100 opacity-100" : "scale-0 opacity-0",
        )}
      >
        {label}
      </div>
    </div>
  );
}

/** Panels get a soft lime light that follows the pointer (see .panel in CSS). */
export function usePanelSpotlight() {
  useEffect(() => {
    if (!window.matchMedia(FINE_POINTER).matches) return;
    const move = (e) => {
      const panel = e.target instanceof Element ? e.target.closest(".panel") : null;
      if (!panel) return;
      const r = panel.getBoundingClientRect();
      panel.style.setProperty("--mx", `${e.clientX - r.left}px`);
      panel.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
}

/** Pulls its child a little toward the cursor. For primary buttons only. */
export function Magnetic({ strength = 0.3, className, children }) {
  const ref = useRef(null);

  useGSAP(() => {
    const el = ref.current;
    const mm = gsap.matchMedia();
    mm.add(FINE_POINTER, () => {
      const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
      const move = (e) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - (r.left + r.width / 2)) * strength);
        y((e.clientY - (r.top + r.height / 2)) * strength);
      };
      const leave = () => {
        x(0);
        y(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
      };
    });
    return () => mm.revert();
  });

  return (
    <span ref={ref} className={cx("inline-block will-change-transform", className)}>
      {children}
    </span>
  );
}

/** A paragraph whose words light up one by one as it scrolls through view. */
export function ScrubText({ text, className }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          ".scrub-word",
          { opacity: 0.18 },
          {
            opacity: 1,
            stagger: 0.08,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top 82%", end: "bottom 55%", scrub: 0.4 },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <p ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="scrub-word">
          {word}{" "}
        </span>
      ))}
    </p>
  );
}

/**
 * Stacking cards: each child sticks under the nav and the one before it
 * settles back as the next slides over. Sticky only applies on screens
 * tall and wide enough to hold a whole card (see .stack-card in CSS).
 */
export function CardStack({ className, children }) {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`(min-width: 1024px) and (min-height: 780px) and ${MOTION_OK}`, () => {
        const cards = gsap.utils.toArray(".stack-card");
        cards.slice(0, -1).forEach((card, i) => {
          gsap.to(card, {
            scale: 0.94,
            opacity: 0.45,
            transformOrigin: "center top",
            ease: "none",
            scrollTrigger: {
              trigger: cards[i + 1],
              start: "top bottom",
              end: "top 96px",
              scrub: true,
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export { gsap, ScrollTrigger, useGSAP };
