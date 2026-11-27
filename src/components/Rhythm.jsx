import { useEffect, useRef, useState } from "react";
import { about, site } from "../content";
import { DESKTOP, cx, useInView, useMediaQuery } from "./ui";

const STEP_MS = 3200;

// The About card: instead of a portrait, it shows what working together
// actually looks like, week by week. It plays through on its own once in
// view; hovering, focusing or clicking a step takes over. On touch screens
// the steps follow the scroll instead, so the card moves as you read it.
export default function Rhythm() {
  const [ref, inView] = useInView({ threshold: 0.3 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const steps = about.rhythm.steps;
  const desktop = useMediaQuery(DESKTOP);
  const listRef = useRef(null);

  useEffect(() => {
    if (desktop) return;
    const list = listRef.current;
    if (!list) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      // Step through the list while its top travels from 80% to 30% of the screen.
      const progress = (vh * 0.8 - list.getBoundingClientRect().top) / (vh * 0.5);
      const clamped = Math.min(Math.max(progress, 0), 0.999);
      setActive(Math.floor(clamped * steps.length));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [desktop, steps.length]);

  useEffect(() => {
    if (!desktop || !inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % steps.length), STEP_MS);
    return () => clearInterval(timer);
  }, [desktop, inView, paused, steps.length]);

  return (
    <article
      ref={ref}
      aria-label={about.rhythm.title}
      className="panel relative flex h-full flex-col overflow-hidden p-6 sm:p-8"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <header className="flex items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div className="flex items-center gap-3.5">
          <span
            aria-hidden="true"
            className="grid size-11 shrink-0 place-items-center rounded-full bg-acid font-serif text-2xl italic leading-none text-black"
          >
            {site.name[0]}
          </span>
          <div>
            <p className="font-medium leading-tight tracking-[-0.01em]">{site.name}</p>
            <p className="text-[0.9375rem] text-white/60">{site.role}</p>
          </div>
        </div>
        <p className="label flex items-center gap-2.5 text-right">
          <span className="animate-pulse-dot inline-block size-2 rounded-full bg-acid" aria-hidden="true" />
          <span className="hidden sm:inline">{about.rhythm.status}</span>
        </p>
      </header>

      <p className="label mt-7">{about.rhythm.title}</p>

      <ol ref={listRef} className="relative mt-5 flex-1">
        {/* Rail, with a lime fill that runs down to the active step. */}
        <span className="absolute bottom-3 left-[0.4375rem] top-3 w-px bg-white/12" aria-hidden="true">
          <span
            className="absolute inset-x-0 top-0 origin-top bg-acid transition-[height] duration-700 ease-out-soft"
            style={{ height: `${(active / (steps.length - 1)) * 100}%` }}
          />
        </span>

        {steps.map((step, i) => {
          const on = i === active;
          const done = i < active;
          return (
            <li key={step.when}>
              <button
                type="button"
                aria-current={on ? "step" : undefined}
                onClick={() => setActive(i)}
                onPointerEnter={() => setActive(i)}
                className="group relative grid w-full grid-cols-[1rem_1fr] gap-x-5 py-3.5 text-left"
              >
                <span
                  aria-hidden="true"
                  className={cx(
                    "relative z-10 mt-1.5 size-[0.9375rem] rounded-full border transition-[background-color,border-color,box-shadow] duration-500",
                    on
                      ? "border-acid bg-acid shadow-[0_0_0_5px_rgb(203_249_2/0.16)]"
                      : done
                        ? "border-acid bg-night"
                        : "border-white/25 bg-night",
                  )}
                />
                <span>
                  <span
                    className={cx(
                      "label block transition-colors duration-500",
                      on ? "text-acid" : "text-white/50",
                    )}
                  >
                    {step.when}
                  </span>
                  <span
                    className={cx(
                      "display mt-1.5 block text-[1.5rem] transition-colors duration-500",
                      on ? "text-white" : "text-white/45 group-hover:text-white/75",
                    )}
                  >
                    {step.what}
                  </span>
                  <span
                    className={cx(
                      "grid transition-[grid-template-rows,opacity] duration-500 ease-out-soft",
                      on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                    )}
                  >
                    <span className="overflow-hidden">
                      <span className="block max-w-[34ch] pt-2 text-[0.9375rem] leading-relaxed text-white/65">
                        {step.detail}
                      </span>
                    </span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-white/10 pt-6">
        {about.facts.map((fact) => (
          <div key={fact.label}>
            <dt className="label">{fact.label}</dt>
            <dd className="mt-1 text-[0.9375rem] text-white/85">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
