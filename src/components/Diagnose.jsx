import { useState } from "react";
import { anatomy, diagnose } from "../content";
import { Button, Reveal, cx } from "./ui";

const pad = (n) => String(n).padStart(2, "0");

// The audit form listens for this to preselect the same symptom.
function rememberSymptom(symptom) {
  try {
    sessionStorage.setItem("symptom", symptom);
  } catch {
    // Storage can be blocked (private mode); the form just starts unselected.
  }
  window.dispatchEvent(new Event("symptom"));
}

function Meter({ metric, index }) {
  const cause = metric.status === "cause";
  const cost = metric.name === "CPA";
  return (
    <li
      className={cx(
        "rounded-xl border p-3.5",
        cause ? "border-acid/45 bg-acid/[0.05]" : "border-transparent",
      )}
    >
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-[0.9375rem] font-medium text-white/90">{metric.name}</span>
        <span className={cx("figure shrink-0 whitespace-nowrap text-[1.625rem]", cause ? "text-acid" : "text-white/85")}>
          {metric.value}
        </span>
      </div>

      <div className="relative mt-3 h-2.5 rounded-full bg-white/[0.07]" aria-hidden="true">
        <span
          className={cx("bar-fill block h-full rounded-full", cause ? "bg-acid" : "bg-white/35")}
          style={{ width: `${metric.fill}%`, "--bar-delay": `${index * 90}ms` }}
        />
        {metric.from != null && (
          <span
            className="absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-white/45 bg-night"
            style={{ left: `${metric.from}%` }}
          />
        )}
        <span className="absolute -top-1 h-[18px] w-0.5 -translate-x-1/2 rounded-full bg-white/80" style={{ left: `${metric.target}%` }} />
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-3">
        <span className={cx("label flex items-center gap-2", cause ? "text-acid" : "text-white/55")}>
          {cause && <span className="inline-block size-1.5 shrink-0 bg-acid" aria-hidden="true" />}
          {diagnose.status[metric.status]}
        </span>
        {cost && <span className="label text-white/45">Lower is better</span>}
      </div>
    </li>
  );
}

function Readout({ item }) {
  const hasFrom = item.readout.some((metric) => metric.from != null);
  return (
    <div className="panel p-4 sm:p-6 lg:col-span-5">
      <p className="label px-3.5 pt-1">Example readout</p>
      <ul className="mt-3 grid gap-1 sm:grid-cols-2 sm:gap-x-4 lg:grid-cols-1">
        {item.readout.map((metric, i) => (
          <Meter key={metric.name} metric={metric} index={i} />
        ))}
      </ul>
      <div className="label mt-3 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 px-3.5 pt-4 text-white/50" aria-hidden="true">
        <span className="flex items-center gap-2">
          <span className="h-3 w-0.5 rounded-full bg-white/80" />
          Target
        </span>
        {hasFrom && (
          <span className="flex items-center gap-2">
            <span className="size-2.5 rounded-full border-[1.5px] border-white/45" />
            Before
          </span>
        )}
      </div>
    </div>
  );
}

function Prescription({ item }) {
  return (
    <div className="panel flex flex-col p-5 sm:p-8 lg:col-span-7">
      <p className="label">Diagnosis</p>
      <p className="display mt-3 max-w-[24ch] text-[clamp(1.6rem,3vw,2.25rem)]">{item.verdict}</p>

      <p className="label mt-8">Part to fix</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {item.parts.map((n) => (
          <li key={n}>
            <a
              href="#anatomy"
              className="flex min-h-11 items-center gap-3 rounded-full border border-white/15 py-1.5 pl-3 pr-4 transition-colors duration-300 hover:border-white/40"
            >
              <span className="figure text-[1.375rem] text-acid">{pad(n)}</span>
              <span className="text-[0.9375rem] font-medium text-white/90">{anatomy.parts[n - 1].name}</span>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-1 xl:grid-cols-2">
        <div>
          <p className="label text-acid">What I'd test</p>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-white/80">{item.test}</p>
        </div>
        <div>
          <p className="label">What I'd leave alone</p>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-white/65">{item.leave}</p>
        </div>
      </div>

      <div className="mt-8 lg:mt-auto lg:pt-8">
        <Button
          href="#contact"
          variant="ghost"
          onClick={() => rememberSymptom(item.symptom)}
          className="h-auto! min-h-12 w-full justify-between! whitespace-normal! py-3 text-left sm:w-auto"
        >
          {diagnose.cta}
        </Button>
      </div>
    </div>
  );
}

export default function Diagnose() {
  const [active, setActive] = useState(diagnose.cases[0].id);
  const item = diagnose.cases.find((c) => c.id === active);

  return (
    <div>
      <Reveal className="mb-8 grid gap-5 lg:mb-12 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h3 className="display max-w-[22ch] text-[clamp(1.8rem,3.4vw,2.75rem)] lg:col-span-7">{diagnose.title}</h3>
        <p className="max-w-md text-[1.0625rem] leading-relaxed text-white/65 lg:col-span-5 lg:pb-1">{diagnose.lede}</p>
      </Reveal>

      <Reveal role="group" aria-label="Pick a readout" className="flex flex-wrap gap-2">
        {diagnose.cases.map((c) => {
          const on = c.id === active;
          return (
            <button
              key={c.id}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(c.id)}
              className={cx(
                // Below 360px the labels can't share a row, so they become a full-width list.
                "inline-flex min-h-11 items-center rounded-full border px-4 text-left max-[359px]:w-full text-[0.9375rem] font-medium leading-tight transition-colors duration-300",
                on ? "border-acid bg-acid text-black" : "border-white/15 text-white/80 hover:border-white/40 hover:text-white",
              )}
            >
              {c.symptom}
            </button>
          );
        })}
      </Reveal>

      <div aria-live="polite" className="mt-4 sm:mt-6">
        <div key={item.id} className="animate-rise grid gap-4 lg:grid-cols-12 lg:gap-5">
          <Readout item={item} />
          <Prescription item={item} />
        </div>
      </div>

      <p className="label mt-5">{diagnose.note}</p>
    </div>
  );
}
