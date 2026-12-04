/* eslint-disable react-refresh/only-export-components */
import { Fragment, useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { ArrowUpRight } from "lucide-react";

// Shared building blocks. Every section uses these so spacing, type and
// motion stay identical across the page.

export const cx = (...parts) => parts.filter(Boolean).join(" ");

export const DESKTOP = "(min-width: 1024px)";

/** Live result of a CSS media query (false during prerender). */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}

/** True once the element has scrolled into view (fires once). */
export function useInView({ threshold = 0.12, rootMargin = "0px 0px -6% 0px" } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);

  return [ref, inView];
}

/** Fade-and-rise on scroll. `delay` in ms for staggering siblings. */
export function Reveal({ as = "div", delay = 0, className, style, children, ...rest }) {
  const Tag = as;
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={cx("reveal", inView && "is-in", className)}
      style={{ "--reveal-delay": `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Page-width wrapper. Use inside every section. */
export function Container({ className, children, ...rest }) {
  return (
    <div className={cx("mx-auto w-full max-w-[1240px] px-5 sm:px-8 lg:px-10", className)} {...rest}>
      {children}
    </div>
  );
}

/** Standard vertical rhythm for a section. */
export function Section({ id, className, children, ...rest }) {
  return (
    <section id={id} className={cx("relative py-16 sm:py-20 lg:py-24", className)} {...rest}>
      {children}
    </section>
  );
}

/** Mono label with the lime square. */
export function Eyebrow({ children, className }) {
  return (
    <p className={cx("label flex items-center gap-2.5", className)}>
      <span className="inline-block size-1.5 bg-acid" aria-hidden="true" />
      {children}
    </p>
  );
}

/**
 * Wraps each word in a mask so headlines can rise in word by word.
 * The parent needs class "split" (plays when an ancestor gets "is-in")
 * or "split-load" (plays on page load).
 */
export function SplitWords({ text, start = 0, className }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      <span className="split-word">
        <span className={className} style={{ "--i": start + i }}>
          {word}
        </span>
      </span>{" "}
    </Fragment>
  ));
}

/**
 * Section header: index + label on a hairline that draws in, a title that
 * rises word by word, optional lede. `title` is `{ lead, accent }`.
 */
export function SectionHead({ index, label, title, lede, className, as = "h2" }) {
  const Tag = as;
  const [ref, inView] = useInView();
  const leadWords = title.lead.split(" ").length;
  return (
    <div ref={ref} className={cx("mb-14 lg:mb-20", inView && "is-in", className)}>
      <div className="head-rule mb-8 flex items-center gap-4 pt-5">
        <span className="label text-acid">{index}</span>
        <span className="label">{label}</span>
      </div>
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
        <Tag className="display split text-[clamp(2.4rem,5.6vw,4.75rem)] lg:col-span-8">
          <SplitWords text={title.lead} />
          <SplitWords text={title.accent} start={leadWords} className="accent" />
        </Tag>
        {lede && (
          <p
            className={cx(
              "reveal max-w-md text-[1.0625rem] leading-relaxed text-white/65 lg:col-span-4 lg:pb-2",
              inView && "is-in",
            )}
            style={{ "--reveal-delay": "260ms" }}
          >
            {lede}
          </p>
        )}
      </div>
    </div>
  );
}

/** Link styled as a button. variant: "primary" | "ghost" | "dark". */
export function Button({ href, variant = "primary", size = "md", arrow = true, className, children, ...rest }) {
  const base =
    "group/btn inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.98]";
  const sizes = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-6 text-[0.9375rem]",
    lg: "h-14 px-8 text-base",
  };
  const variants = {
    primary: "bg-acid text-black hover:bg-white",
    ghost: "border border-white/15 text-white hover:border-white/40 hover:bg-white/5",
    dark: "bg-black text-white hover:bg-night/80",
  };
  return (
    <a href={href} className={cx(base, sizes[size], variants[variant], className)} {...rest}>
      {children}
      {arrow && (
        <ArrowUpRight
          className="size-4 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </a>
  );
}

/** Small rounded tag. */
export function Chip({ children, className }) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/70",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Counts from 0 to `to` when scrolled into view. */
export function CountUp({ to, prefix = "", suffix = "", decimals = 0, duration = 1400, delay = 0, className }) {
  const [ref, inView] = useInView({ threshold: 0, rootMargin: "0px" });
  // The server render and reduced-motion visitors get the final number outright.
  const [value, setValue] = useState(() =>
    typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? to : 0,
  );

  // `delay` holds the count back until that long after mount (so it waits out
  // the intro), not after scrolling in: once it has passed, counting starts
  // the moment the number is in view.
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = performance.now();
  }, []);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame;
    const start = reduced ? 0 : Math.max(performance.now(), mountedAt.current + delay);
    const tick = (now) => {
      const t = reduced ? 1 : Math.min(1, Math.max(0, now - start) / duration);
      setValue(to * (1 - Math.pow(1 - t, 3)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, to, duration, delay]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </span>
  );
}
