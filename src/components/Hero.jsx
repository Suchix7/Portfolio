import { useRef, useState } from "react";
import { TrendingUp } from "lucide-react";
import { hero, site } from "../content";
import AdCard from "./AdCard";
import { Button, Container, CountUp, Eyebrow, SplitWords, cx } from "./ui";
import { FINE_POINTER, INTRO_MS, MOTION_OK, Magnetic, gsap, useGSAP } from "./motion";

// Everything in the hero waits for the opening loader to lift.
const AFTER_INTRO = INTRO_MS;
const rise = (ms) => ({ "--rise-delay": `${AFTER_INTRO + ms}ms` });

/** Floating metric tag pinned to the creative deck. */
function MetricTag({ label, value, className, delay, lime = false }) {
  return (
    <div className={cx("hero-tag pointer-events-none absolute z-30", className)}>
      <div className="animate-rise" style={rise(delay)}>
        <div
          className={cx(
            "flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-[0_20px_50px_-12px_rgb(0_0_0/0.8)] backdrop-blur-xl",
            lime ? "border-acid/60 bg-acid text-black" : "border-white/12 bg-night/85 text-white",
          )}
        >
          {lime && <TrendingUp className="size-4" aria-hidden="true" />}
          <div className="leading-none">
            <p
              className={cx(
                "font-mono text-[0.625rem] uppercase tracking-[0.14em]",
                lime ? "text-black/65" : "text-white/55",
              )}
            >
              {label}
            </p>
            <p className="figure mt-1.5 text-2xl">{value}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// The deck: five formats, three on the table at a time.
const DECK = [
  { variant: "notes", name: "Native static" },
  { variant: "ugc", name: "Pain hook video" },
  { variant: "versus", name: "Us vs. them" },
  { variant: "review", name: "Review static" },
  { variant: "headline", name: "Headline static" },
];

// Where a card sits, by its distance from the front card. Percentages are
// of the deck box; `spread` is how far it travels as the page scrolls.
const SLOTS = {
  center: { left: 27.5, top: 3, width: 45, rotate: 0, z: 20, opacity: 1, spread: [0, -46] },
  right: { left: 60, top: 14, width: 39, rotate: 8, z: 10, opacity: 1, spread: [64, -12] },
  left: { left: 1, top: 11, width: 39, rotate: -9, z: 10, opacity: 1, spread: [-64, -26] },
  hidden: { left: 30.5, top: 9, width: 39, rotate: 0, z: 0, opacity: 0, spread: [0, 0] },
};

const slotFor = (index, front) => {
  const rel = (index - front + DECK.length) % DECK.length;
  if (rel === 0) return "center";
  if (rel === 1) return "right";
  if (rel === DECK.length - 1) return "left";
  return "hidden";
};

/** Click any card to bring it to the front. Opens on scroll, leans to the cursor. */
function CreativeDeck() {
  const [front, setFront] = useState(1);

  return (
    <div className="relative mx-auto w-full max-w-[560px] [perspective:1400px] lg:mr-0">
      <div
        className="hero-glow absolute left-1/2 top-[45%] size-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-acid/20 blur-[110px]"
        aria-hidden="true"
      />

      <div className="animate-rise" style={rise(300)}>
        <div className="hero-deck hero-tilt relative aspect-[10/9] [transform-style:preserve-3d]">
          {DECK.map((card, i) => {
            const key = slotFor(i, front);
            const slot = SLOTS[key];
            const isFront = key === "center";
            return (
              <button
                key={card.variant}
                type="button"
                data-cursor={isFront ? "Next" : "View"}
                aria-label={isFront ? `${card.name}, showing. Show the next format` : `Show the ${card.name} ad`}
                aria-hidden={key === "hidden" || undefined}
                tabIndex={key === "hidden" ? -1 : 0}
                onClick={() => setFront(isFront ? (front + 1) % DECK.length : i)}
                className={cx(
                  "hero-deck-card absolute block cursor-pointer rounded-[1.6rem] focus-visible:outline-offset-4",
                  key === "hidden" && "pointer-events-none",
                )}
                style={{
                  left: `${slot.left}%`,
                  top: `${slot.top}%`,
                  width: `${slot.width}%`,
                  zIndex: slot.z,
                  opacity: slot.opacity,
                  rotate: `calc(${slot.rotate}deg + var(--spread, 0) * ${slot.rotate * 0.7}deg)`,
                  translate: `calc(var(--spread, 0) * ${slot.spread[0]}px) calc(var(--spread, 0) * ${slot.spread[1]}px)`,
                }}
              >
                <span className="block animate-float" style={{ animationDelay: `${-i * 1.4}s` }}>
                  <AdCard variant={card.variant} label={`${card.name} ad example`} />
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <MetricTag label="Hook rate" value="38%" className="-top-[3%] left-0 sm:-left-6" delay={760} />
      <MetricTag label="Winner, scaled" value="2x spend" className="bottom-[13%] right-0 sm:-right-2" delay={900} lime />

      <div className="mt-2 flex animate-rise items-center justify-between gap-4" style={rise(1000)}>
        <p className="label" aria-live="polite">
          <span className="text-acid">{String(front + 1).padStart(2, "0")}</span> / {String(DECK.length).padStart(2, "0")}
          <span className="ml-3 text-white/80">{DECK[front].name}</span>
        </p>
        <p className="label hidden sm:block">Click a card to shuffle</p>
      </div>
    </div>
  );
}

const Hero = () => {
  const root = useRef(null);
  const leadWords = hero.titleLead.split(" ").length;

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Scroll: the deck opens and the copy drifts up slower than the page.
      mm.add(MOTION_OK, () => {
        const scrollTrigger = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.6 };
        gsap.to(".hero-deck", { "--spread": 1, ease: "none", scrollTrigger });
        gsap.to(".hero-tag", { yPercent: -60, ease: "none", scrollTrigger });
        gsap.to(".hero-glow", { scale: 1.35, opacity: 0.5, ease: "none", scrollTrigger });
        gsap.to(".hero-copy", { yPercent: -8, ease: "none", scrollTrigger });
      });

      // Pointer: the whole deck leans a few degrees toward the cursor.
      mm.add(FINE_POINTER, () => {
        const rotY = gsap.quickTo(".hero-tilt", "rotationY", { duration: 0.9, ease: "power3.out" });
        const rotX = gsap.quickTo(".hero-tilt", "rotationX", { duration: 0.9, ease: "power3.out" });
        const move = (e) => {
          rotY((e.clientX / window.innerWidth - 0.5) * 10);
          rotX((0.5 - e.clientY / window.innerHeight) * 7);
        };
        window.addEventListener("pointermove", move, { passive: true });
        return () => window.removeEventListener("pointermove", move);
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative overflow-hidden pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-44">
      <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />

      <Container className="relative">
        <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-8">
          <div className="hero-copy lg:col-span-7">
            <div className="animate-rise" style={rise(0)}>
              <Eyebrow>{hero.eyebrow}</Eyebrow>
            </div>

            <h1
              className="display split-load mt-7 text-[clamp(3rem,8.4vw,7.25rem)]"
              style={{ "--d": `${AFTER_INTRO}ms` }}
            >
              <SplitWords text={hero.titleLead} />
              <SplitWords text={hero.titleAccent} start={leadWords} className="accent" />
            </h1>

            <p
              className="mt-8 max-w-[34rem] animate-rise text-lg leading-relaxed text-white/70 sm:text-xl"
              style={rise(420)}
            >
              {hero.lede}
            </p>

            <div className="mt-10 flex animate-rise flex-wrap items-center gap-3" style={rise(520)}>
              <Magnetic>
                <Button href="#contact" size="lg">
                  {hero.primaryCta}
                </Button>
              </Magnetic>
              <Button href="#work" size="lg" variant="ghost" arrow={false}>
                {hero.secondaryCta}
              </Button>
            </div>

            <p className="mt-5 animate-rise text-sm text-white/50" style={rise(600)}>
              Free, no call needed. Based in {site.location}, working with brands worldwide.
            </p>
          </div>

          <div className="lg:col-span-5">
            <CreativeDeck />
          </div>
        </div>

        <dl
          className="mt-20 grid animate-rise grid-cols-1 divide-y divide-white/10 border-y border-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:mt-28"
          style={rise(700)}
        >
          {hero.stats.map((stat) => (
            <div key={stat.label} className="flex items-baseline gap-4 py-6 sm:flex-col sm:gap-2 sm:px-8 sm:first:pl-0">
              <dd className="figure order-1 text-5xl sm:text-6xl">
                <CountUp {...stat.count} delay={AFTER_INTRO + 800} />
              </dd>
              <dt className="order-2 text-[0.9375rem] text-white/60">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
};

export default Hero;
