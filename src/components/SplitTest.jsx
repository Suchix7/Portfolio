import { useEffect, useRef, useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { splitTest } from "../content";
import AdCard from "./AdCard";
import { Container, Reveal, Section, SectionHead, cx } from "./ui";

const shown = (on) => (on ? "visible opacity-100 translate-y-0" : "invisible opacity-0 -translate-y-1");

function Badge({ won, children }) {
  return (
    <span
      className={cx(
        "label rounded-full px-2.5 py-1",
        won ? "bg-acid text-black" : "border border-white/15 bg-night/60 text-white/60",
      )}
    >
      {children}
    </span>
  );
}

function OptionCard({ option, pick, onPick, buttonRef }) {
  const voted = pick !== null;
  const mine = pick === option.id;
  const tone = option.won ? "text-acid" : "text-white/80";

  return (
    <article
      className={cx(
        "panel flex h-full flex-col transition-[translate,border-color,box-shadow] duration-500 ease-out-soft",
        "has-[button:enabled:hover]:-translate-y-1 has-[button:enabled:hover]:border-white/25",
        "has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-4 has-[button:focus-visible]:outline-acid",
        voted &&
          option.won &&
          "border-acid/70 shadow-[0_0_0_1px_rgb(203_249_2/0.25),0_40px_100px_-40px_rgb(203_249_2/0.5)]",
      )}
    >
      <button
        ref={buttonRef}
        type="button"
        disabled={voted}
        aria-pressed={mine}
        data-cursor="Pick"
        onClick={() => onPick(option.id)}
        className="group/opt flex w-full flex-col text-left focus-visible:outline-none enabled:cursor-pointer"
      >
        <span
          className={cx(
            "relative grid place-items-center rounded-[0.9rem] border border-white/[0.06] bg-black/45 transition-[padding] duration-700 ease-out-soft",
            "m-1.5 sm:m-2.5",
            voted ? "pb-4 pt-11 sm:py-7" : "pb-6 pt-12 sm:py-12",
          )}
        >
          <span className="absolute left-2.5 top-2.5 flex items-center gap-2 sm:left-4 sm:top-4">
            <span className="grid size-7 place-items-center rounded-full border border-white/15 bg-night/60 font-display text-sm font-bold sm:size-9 sm:text-base">
              {option.id}
            </span>
            <span className={cx("hidden transition-[opacity,translate,visibility] duration-500 sm:inline", shown(mine))}>
              <Badge>Your pick</Badge>
            </span>
          </span>
          <span
            className={cx(
              "absolute right-2.5 top-2.5 transition-[opacity,translate,visibility] delay-200 duration-500",
              "sm:right-4 sm:top-4",
              shown(voted),
            )}
          >
            <Badge won={option.won}>{option.verdict}</Badge>
          </span>

          <AdCard
            variant={option.adVariant}
            label={`Option ${option.id}: ${option.name}`}
            className={cx(
              "transition-[width,opacity] duration-700 ease-out-soft",
              voted ? "w-[84px] sm:w-[128px] md:w-[148px]" : "w-[min(118px,30vw)] sm:w-[200px] md:w-[228px]",
              voted && !option.won && "opacity-60",
            )}
          />
        </span>

        <span className="flex items-start justify-between gap-5 px-3.5 pb-5 pt-2 sm:px-7 sm:pb-7 sm:pt-4">
          <span>
            <span className="block font-display text-[1.0625rem] font-bold leading-tight tracking-[-0.02em] sm:text-[1.5rem]">
              {option.name}
            </span>
            <span className="mt-1.5 block text-[0.8125rem] leading-snug text-white/65 sm:mt-2 sm:text-[0.9375rem] sm:leading-relaxed">
              {option.description}
            </span>
          </span>
          {!voted && (
            <span
              aria-hidden="true"
              className="hidden size-10 shrink-0 place-items-center rounded-full sm:grid border border-white/15 transition-colors duration-300 group-hover/opt:border-acid group-hover/opt:bg-acid group-hover/opt:text-black"
            >
              <ArrowRight className="size-4" />
            </span>
          )}
        </span>
      </button>

      <div
        className={cx(
          "grid transition-[grid-template-rows,opacity,visibility] duration-700 ease-out-soft",
          voted ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="mx-3.5 border-t border-white/10 pb-5 pt-4 sm:mx-7 sm:pb-7 sm:pt-6">
            <dl className="grid gap-2.5 sm:grid-cols-3 sm:gap-4">
              {option.metrics.map((metric) => (
                <div key={metric.label} className="flex items-baseline justify-between gap-2 sm:block">
                  <dt className="label">{metric.label}</dt>
                  <dd className={cx("figure text-[1.375rem] sm:mt-2.5 sm:text-[clamp(1.9rem,3.4vw,2.75rem)]", tone)}>
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-[0.8125rem] leading-snug text-white/65 sm:mt-6 sm:text-[0.9375rem] sm:leading-relaxed">
              {option.why}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function SplitTest() {
  const [pick, setPick] = useState(null);
  const firstOptionRef = useRef(null);
  const tryAgainRef = useRef(null);
  const hasVoted = useRef(false);
  const picked = splitTest.options.find((option) => option.id === pick);

  // Keep keyboard focus on something that still exists after each state change.
  useEffect(() => {
    if (pick) {
      hasVoted.current = true;
      tryAgainRef.current?.focus({ preventScroll: true });
    } else if (hasVoted.current) {
      firstOptionRef.current?.focus({ preventScroll: true });
    }
  }, [pick]);

  return (
    <Section id="split-test">
      <Container>
        <SectionHead index="02" label="Try it" title={splitTest.title} lede={splitTest.lede} />

        <div role="group" aria-label="Ad options" className="grid grid-cols-2 gap-3 sm:gap-5 lg:gap-8">
          {splitTest.options.map((option, i) => (
            <Reveal key={option.id} delay={i * 100}>
              <OptionCard
                option={option}
                pick={pick}
                onPick={setPick}
                buttonRef={i === 0 ? firstOptionRef : undefined}
              />
            </Reveal>
          ))}
        </div>

        <div aria-live="polite" className="mt-5 lg:mt-8">
          {picked && (
            <div className="panel animate-rise flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-4">
                <span
                  aria-hidden="true"
                  className={cx("mt-2.5 size-2.5 shrink-0 rounded-full", picked.won ? "bg-acid" : "bg-white/40")}
                />
                <div>
                  <p className="label">Your pick: option {picked.id}</p>
                  <p className="mt-2 max-w-2xl text-lg leading-snug text-white/85 sm:text-xl">
                    {picked.won ? splitTest.feedback.right : splitTest.feedback.wrong}
                  </p>
                </div>
              </div>
              <button
                ref={tryAgainRef}
                type="button"
                onClick={() => setPick(null)}
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-full py-1 text-[0.9375rem] font-medium text-white/70 underline-offset-4 transition-colors hover:text-white hover:underline sm:self-auto"
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                Try again
              </button>
            </div>
          )}
        </div>
      </Container>
    </Section>
  );
}
