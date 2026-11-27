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

/** Short branded curtain on first paint, then it gets out of the way. */
export function Intro() {
  const [done, setDone] = useState(() => typeof window === "undefined" || !window.matchMedia(MOTION_OK).matches);
  if (done) return null;
  return (
    <div
      className="intro"
      aria-hidden="true"
      onAnimationEnd={(e) => e.target === e.currentTarget && setDone(true)}
    >
      <div className="w-[min(78vw,26rem)]">
        <p className="display split-load text-[clamp(2rem,7vw,3.25rem)]">
          <SplitWords text={site.name} />
        </p>
        <div className="mt-5 h-px bg-white/15">
          <div className="intro-bar h-full bg-acid" />
        </div>
        <p className="label mt-4">{site.role}</p>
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
