import { useEffect, useRef, useState } from "react";
import { anatomy } from "../content";
import AdCard from "./AdCard";
import Diagnose from "./Diagnose";
import { Container, DESKTOP, Reveal, Section, SectionHead, cx, useMediaQuery } from "./ui";

const pad = (n) => String(n).padStart(2, "0");

function Marker({ n, part, active, onSelect }) {
  const fromLeft = part.spot.x < 50;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      aria-label={`${n}. ${part.name}`}
      className={cx(
        // The ::before widens the tap area to 44px without growing the dot.
        "absolute z-10 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border font-mono text-[11px] font-medium transition-colors duration-300 before:absolute before:-inset-2 before:rounded-full",
        active
          ? "animate-pulse-dot border-acid bg-acid text-black"
          : "border-white/30 bg-night/90 text-white/80 hover:border-white/70 hover:text-white",
      )}
      style={{ left: `${part.spot.x}%`, top: `${part.spot.y}%` }}
    >
      <span
        aria-hidden="true"
        className={cx(
          "pointer-events-none absolute top-1/2 h-px w-[50vw] transition-colors duration-300",
          fromLeft ? "right-full" : "left-full",
          active ? "bg-acid/70" : "bg-white/20",
        )}
      />
      {n}
    </button>
  );
}

function AdStage({ active, onSelect }) {
  return (
    <div className="panel p-2">
      <div className="relative overflow-hidden rounded-[0.9rem] border border-white/[0.06] bg-black/50 px-12 py-4 sm:px-20 sm:py-6 lg:px-10 lg:py-10 xl:px-12 xl:py-12">
        <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
        {/* From lg the ad is capped by its column as well as the screen height,
            so it never outgrows the stage on a 1024px-wide tablet in landscape. */}
        <div className="relative mx-auto w-[clamp(108px,min(30vw,calc((100svh-24rem)*0.5625)),170px)] lg:w-full lg:max-w-[min(320px,calc((100svh-17rem)*0.5625))]">
          <AdCard variant="headline" label="Example ad, marked with its five decisions" {...anatomy.example} />
          {anatomy.parts.map((part, i) => (
            <Marker key={part.id} n={i + 1} part={part} active={active === i} onSelect={() => onSelect(i)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function PartRow({ part, index, active, onSelect, rowRef }) {
  const activate = () => onSelect(index);
  const onPointerMove = (e) => {
    if (!active && e.pointerType === "mouse" && (e.movementX || e.movementY)) activate();
  };
  return (
    <li ref={rowRef} data-index={index} className="border-b border-white/10">
      <button
        type="button"
        onClick={activate}
        onFocus={activate}
        onPointerMove={onPointerMove}
        aria-expanded={active}
        className={cx(
          "grid w-full grid-cols-[3rem_minmax(0,1fr)] gap-x-5 py-7 text-left transition-opacity duration-500 ease-out-soft sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-x-8 lg:py-12",
          active ? "opacity-100" : "opacity-55 hover:opacity-70 lg:opacity-45",
        )}
      >
        <span
          className={cx(
            "figure text-[2.5rem] transition-colors duration-500 sm:text-[3.25rem]",
            active ? "text-acid" : "text-white/30",
          )}
        >
          {pad(index + 1)}
        </span>
        <span className="min-w-0">
          <span className="display block text-[1.6rem]">{part.name}</span>
          <span className="mt-3 block max-w-[34rem] text-[0.9375rem] leading-relaxed text-white/65">
            {part.body}
          </span>
          <span
            aria-hidden={!active}
            className={cx(
              "grid transition-[grid-template-rows] duration-500 ease-out-soft",
              active ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
            )}
          >
            <span className="overflow-hidden">
              <span className="label flex items-center gap-2.5 pt-5 text-acid">
                <span className="inline-block size-1.5 shrink-0 bg-acid" aria-hidden="true" />
                {part.test}
              </span>
            </span>
          </span>
        </span>
      </button>
    </li>
  );
}

function Dissection() {
  const [active, setActive] = useState(0);
  const desktop = useMediaQuery(DESKTOP);
  const rows = useRef([]);

  // The row crossing a band in the viewport becomes active. On mobile the
  // ad sticks to the top of the screen, so the band sits lower, under it.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.index));
        });
      },
      { rootMargin: desktop ? "-45% 0px -45% 0px" : "-60% 0px -30% 0px" },
    );
    rows.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [desktop]);

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-14">
      <Reveal className="sticky top-[5rem] z-20 self-start rounded-[1.25rem] bg-night sm:top-24 lg:top-28 lg:col-span-5 lg:bg-transparent">
        <AdStage active={active} onSelect={setActive} />
      </Reveal>
      <ol className="border-t border-white/10 lg:col-span-7">
        {anatomy.parts.map((part, i) => (
          <PartRow
            key={part.id}
            part={part}
            index={i}
            active={active === i}
            onSelect={setActive}
            rowRef={(el) => {
              rows.current[i] = el;
            }}
          />
        ))}
      </ol>
    </div>
  );
}

export default function Anatomy() {
  return (
    <Section id="anatomy">
      <Container>
        <SectionHead index="03" label="Anatomy of an ad" title={anatomy.title} lede={anatomy.lede} />
        <Dissection />

        <div className="mt-24 lg:mt-36">
          <Diagnose />
        </div>
      </Container>
    </Section>
  );
}
