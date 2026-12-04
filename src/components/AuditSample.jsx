import { useId, useRef, useState } from "react";
import { auditSample } from "../content";
import { Button, Chip, Reveal, cx } from "./ui";

// The free audit as a worked example: the offer on the left, a mock of the
// document on the right. The brand is invented, and the "Made-up brand" chip
// stays on screen at every width so nobody takes it for a client result.
export default function AuditSample() {
  const [active, setActive] = useState(0);
  const uid = useId();
  const tabRefs = useRef([]);
  const { tabs } = auditSample;
  const tab = tabs[active];

  // Arrow keys, Home and End move between tabs (roving tabindex).
  const onKeyDown = (event) => {
    const last = tabs.length - 1;
    const next =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? (active + 1) % tabs.length
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? (active + last) % tabs.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <Reveal as="article" aria-label={auditSample.name} className="panel mb-4 p-5 sm:p-8 lg:p-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col lg:col-span-5">
          <p className="label flex items-center gap-2.5">
            <span className="inline-block size-1.5 bg-acid" aria-hidden="true" />
            {auditSample.price}
          </p>
          <h3 className="display mt-5 text-[2.25rem] sm:text-[2.75rem]">{auditSample.name}</h3>
          <p className="mt-4 max-w-[46ch] text-[1rem] leading-relaxed text-white/70">{auditSample.pitch}</p>
          <div className="mt-8">
            <Button href="#contact" className="w-full sm:w-auto">
              {auditSample.cta}
            </Button>
          </div>
          <p className="mt-4 text-[0.9375rem] leading-snug text-white/60">{auditSample.keep}</p>
        </div>

        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-white/10 bg-black/40 p-3.5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
              <p className="label">{auditSample.docLabel}</p>
              <Chip className="whitespace-nowrap border-acid/40 text-acid">{auditSample.docChip}</Chip>
            </div>
            <p className="mt-3 text-[1rem] font-medium leading-snug text-white">{auditSample.docBrand}</p>

            <div role="tablist" aria-label="Sections of the example audit" className="mt-5 grid grid-cols-3 gap-2">
              {tabs.map((t, i) => {
                const on = i === active;
                return (
                  <button
                    key={t.id}
                    ref={(el) => (tabRefs.current[i] = el)}
                    id={`${uid}-tab-${t.id}`}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls={`${uid}-panel`}
                    tabIndex={on ? 0 : -1}
                    onClick={() => setActive(i)}
                    onKeyDown={onKeyDown}
                    className={cx(
                      "min-h-11 rounded-full border px-1 text-[0.8125rem] leading-tight font-medium tracking-[-0.01em] transition-colors duration-300 sm:px-4 sm:text-[0.9375rem] sm:leading-normal",
                      on
                        ? "border-acid bg-acid text-black"
                        : "border-white/15 text-white/75 hover:border-white/40 hover:text-white",
                    )}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>

            <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${tab.id}`}>
              <ol key={tab.id} className="animate-rise mt-5 flex flex-col">
                {tab.items.map((item, i) => (
                  <li
                    key={item}
                    className="grid grid-cols-[2rem_1fr] gap-x-2 border-t border-white/10 py-4 first:border-t-0 first:pt-1 last:pb-1 sm:grid-cols-[2.5rem_1fr]"
                  >
                    <span className="label pt-1 text-acid">{String(i + 1).padStart(2, "0")}</span>
                    <p className="text-[0.9375rem] leading-relaxed text-white/80 sm:text-base">{item}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
