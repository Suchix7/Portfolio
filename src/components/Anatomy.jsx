import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { anatomy } from "../content";
import AdCard from "./AdCard";
import { Container, Reveal, Section, SectionHead, cx } from "./ui";

const DESKTOP = "(min-width: 1024px)";

const pad = (n) => String(n).padStart(2, "0");

function useMediaQuery(query) {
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

function Marker({ n, part, active, onSelect }) {
  const fromLeft = part.spot.x < 50;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      aria-label={`${n}. ${part.name}`}
      className={cx(
        "absolute z-10 grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border font-mono text-[11px] font-medium transition-colors duration-300",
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
      <div className="relative overflow-hidden rounded-[0.9rem] border border-white/[0.06] bg-black/50 px-12 py-10 sm:px-20 lg:px-12 lg:py-12">
        <div className="grid-fade pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto w-[clamp(180px,50vw,240px)] lg:w-[min(320px,calc((100svh-15rem)*0.5625))]">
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
          "grid w-full grid-cols-[3rem_minmax(0,1fr)] gap-x-5 py-8 text-left transition-opacity duration-500 ease-out-soft sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:gap-x-8 lg:py-12",
          active ? "opacity-100" : "opacity-45 hover:opacity-70",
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

  useEffect(() => {
    if (!desktop) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    rows.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [desktop]);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
      <Reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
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

function FormatRow({ format, index }) {
  return (
    <Reveal
      as="li"
      delay={index * 70}
      className="group grid gap-5 border-b border-white/10 py-7 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-12 lg:items-baseline lg:gap-10 lg:py-9"
    >
      <div className="flex items-baseline gap-4 sm:col-span-2 lg:col-span-5">
        <span className="label w-6 shrink-0 text-acid transition-[opacity,translate] duration-500 ease-out-soft lg:-translate-x-1 lg:opacity-0 lg:group-hover:translate-x-0 lg:group-hover:opacity-100">
          {pad(index + 1)}
        </span>
        <h4 className="display text-[clamp(1.5rem,2.4vw,2rem)] text-white/85 transition-[color,translate] duration-500 ease-out-soft group-hover:text-white lg:group-hover:translate-x-1.5">
          {format.name}
        </h4>
      </div>
      <div className="pl-10 lg:col-span-3 lg:pl-0">
        <p className="label">Job</p>
        <p className="mt-2 text-[1.0625rem] font-medium leading-snug text-acid">{format.job}</p>
      </div>
      <div className="pl-10 sm:pl-0 lg:col-span-4">
        <p className="label">Use it when</p>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/65 transition-colors duration-500 group-hover:text-white/85">
          {format.when}
        </p>
      </div>
    </Reveal>
  );
}

export default function Anatomy() {
  return (
    <Section id="anatomy">
      <Container>
        <SectionHead index="03" label="Anatomy of an ad" title={anatomy.title} lede={anatomy.lede} />
        <Dissection />

        <div className="mt-24 lg:mt-36">
          <Reveal className="mb-10 lg:mb-14">
            <h3 className="display max-w-[22ch] text-[clamp(1.8rem,3.4vw,2.75rem)]">{anatomy.formatsTitle}</h3>
          </Reveal>
          <ul className="border-t border-white/10">
            {anatomy.formats.map((format, i) => (
              <FormatRow key={format.name} format={format} index={i} />
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
