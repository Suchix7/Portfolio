import { method } from "../content";
import { Section, Container, SectionHead, Reveal, cx } from "./ui";

// Desktop rhythm: wide tiles alternate sides so the bento zig-zags
// while the reading order stays 01 to 06.
const wideStages = new Set(["01", "04", "06"]);

// Greeked line of text. `tone` replaces the default fill.
const Bar = ({ w, tone = "bg-white/15" }) => (
  <span className={cx("block h-1.5 rounded-full", tone)} style={{ width: `${w}%` }} />
);

function Quotes() {
  const cards = [
    { pos: "left-[6%] top-[12%] -rotate-[5deg]", rows: [85, 60, 72] },
    { pos: "right-[6%] top-[8%] rotate-[4deg]", rows: [70, 90, 45] },
    { pos: "left-1/2 top-[34%] -translate-x-1/2 rotate-[1deg]", rows: [78, "hl", 52], front: true },
  ];
  return (
    <div className="relative h-full">
      {cards.map((card, i) => (
        <div
          key={i}
          className={cx(
            "absolute w-[58%] max-w-[220px] rounded-lg border p-3 shadow-[0_12px_30px_-12px_rgb(0_0_0/0.9)]",
            card.front ? "z-10 border-white/15 bg-[#1b1b1b]" : "border-white/10 bg-coal",
            card.pos,
          )}
        >
          <span className="mb-2 block font-serif text-xl leading-none text-white/30">&ldquo;</span>
          <div className="flex flex-col gap-2">
            {card.rows.map((row, j) =>
              row === "hl" ? (
                <span
                  key={j}
                  className="block h-2.5 w-[64%] rounded-[3px] bg-acid/85 transition-colors duration-500 group-hover:bg-acid"
                />
              ) : (
                <Bar key={j} w={row} />
              ),
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function Matrix() {
  const heat = [
    [0.05, 0.12, 0.06, 0.09, 0.04],
    [0.1, 0.05, 0.16, "win", 0.07],
    [0.04, 0.09, 0.05, 0.12, 0.1],
    [0.08, 0.04, 0.11, 0.06, 0.05],
  ];
  return (
    <div className="flex h-full items-center justify-center px-5">
      <div className="grid w-full max-w-[280px] grid-cols-[auto_1fr] gap-x-3 gap-y-2.5">
        <span />
        <span className="label">Angles</span>
        <span className="label self-center [writing-mode:vertical-rl] rotate-180">Hooks</span>
        <div className="grid grid-cols-5 gap-1.5">
          {heat.flat().map((v, i) => (
            <span
              key={i}
              className={cx(
                "h-5 rounded-[5px]",
                v === "win" && "bg-acid shadow-[0_0_18px_rgb(203_249_2/0.35)]",
              )}
              style={v === "win" ? undefined : { background: `rgb(255 255 255 / ${v})` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function Brief() {
  const rows = [
    { name: "Hook", bars: [72, 48], signal: true },
    { name: "Retain", bars: [88, 60] },
    { name: "Reward", bars: [64, 40] },
  ];
  return (
    <div className="flex h-full items-center justify-center px-5">
      <div className="flex w-full max-w-[300px] gap-3 rounded-lg border border-white/10 bg-coal p-3.5">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-center gap-2 border-b border-white/10 pb-2.5">
            <span className="size-2 rounded-full bg-white/25" />
            <Bar w={55} tone="bg-white/30" />
          </div>
          {rows.map((row) => (
            <div key={row.name} className="grid grid-cols-[4.25rem_1fr] items-center gap-2">
              <span className={cx("label", row.signal && "text-white/80")}>{row.name}</span>
              <div className="flex flex-col gap-1.5">
                {row.bars.map((w, i) => (
                  <Bar
                    key={i}
                    w={w}
                    tone={row.signal && i === 0 ? "bg-acid/80 transition-colors duration-500 group-hover:bg-acid" : undefined}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="relative aspect-[9/16] w-[3.25rem] shrink-0 self-center overflow-hidden rounded-md border border-white/15 bg-[radial-gradient(100%_70%_at_50%_25%,#33362a,#121210)]">
          <div className="absolute inset-x-1.5 top-[42%] flex flex-col items-center gap-1">
            <span className="h-1 w-full rounded-sm bg-white/70" />
            <span className="h-1 w-3/4 rounded-sm bg-white/70" />
          </div>
          <span className="absolute inset-x-1.5 bottom-1.5 h-0.5 rounded-full bg-white/20" />
        </div>
      </div>
    </div>
  );
}

function Pyramid() {
  const tiers = [
    { step: "3", name: "CTA", width: "44%" },
    { step: "2", name: "Value prop", width: "70%" },
    { step: "1", name: "Hooks", width: "96%", active: true },
  ];
  return (
    <div className="flex h-full items-center justify-center px-5">
      <div className="flex w-full max-w-[280px] flex-col items-center gap-1.5">
        {tiers.map((tier) => (
          <div
            key={tier.name}
            className={cx(
              "flex h-10 items-center justify-center gap-2 transition-colors duration-500 [clip-path:polygon(7%_0,93%_0,100%_100%,0_100%)]",
              tier.active ? "bg-acid/90 group-hover:bg-acid" : "bg-white/[0.07]",
            )}
            style={{ width: tier.width }}
          >
            <span className={cx("label", tier.active ? "text-black/55" : "text-white/35")}>{tier.step}</span>
            <span className={cx("label", tier.active ? "text-black" : "text-white/65")}>{tier.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Meter({ name, reading, fill, target, flagged }) {
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between">
        <span className="label text-white/75">{name}</span>
        <span className={cx("label", flagged ? "text-acid" : "text-white/45")}>{reading}</span>
      </div>
      <div className="relative h-2 rounded-full bg-white/[0.07]">
        <div
          className={cx("h-full rounded-full", flagged ? "bg-white/25" : "bg-white/55")}
          style={{ width: `${fill}%` }}
        />
        <span className="absolute -top-1 h-4 w-px bg-white/40" style={{ left: `${target}%` }} />
        {flagged && (
          <span
            className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-acid bg-night"
            style={{ left: `${fill}%` }}
          />
        )}
      </div>
    </div>
  );
}

function Diagnosis() {
  return (
    <div className="flex h-full items-center justify-center px-5">
      <div className="flex w-full max-w-[300px] flex-col gap-5">
        <Meter name="Hook rate" reading="Low" fill={22} target={45} flagged />
        <Meter name="Hold rate" reading="Strong" fill={74} target={35} />
        <div className="flex items-center gap-2 border-t border-white/10 pt-3">
          <span className="size-1.5 rounded-full bg-acid" />
          <span className="label text-white/80">Fix the opener</span>
        </div>
      </div>
    </div>
  );
}

function Scale() {
  const marker = 200;
  return (
    <div className="flex h-full flex-col px-5 pb-4 pt-5">
      <div className="relative min-h-0 flex-1">
        <svg viewBox="0 0 300 120" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="method-scale-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#cbf902" stopOpacity="0.22" />
              <stop offset="1" stopColor="#cbf902" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[30, 60, 90].map((y) => (
            <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="rgb(255 255 255 / 0.06)" vectorEffect="non-scaling-stroke" />
          ))}
          <path
            d="M0 98 H60 V80 H120 V62 H180 V42 H240 V22 H300 V120 H0 Z"
            fill="url(#method-scale-fill)"
            className="opacity-70 transition-opacity duration-500 group-hover:opacity-100"
          />
          <path
            d="M0 26 C 70 32, 150 66, 200 84 L 206 30 C 240 34, 275 46, 300 56"
            fill="none"
            stroke="rgb(255 255 255 / 0.4)"
            strokeWidth="1.5"
            strokeDasharray="3 4"
            vectorEffect="non-scaling-stroke"
          />
          <line
            x1={marker}
            x2={marker}
            y1="0"
            y2="120"
            stroke="rgb(255 255 255 / 0.3)"
            strokeDasharray="2 3"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d="M0 98 H60 V80 H120 V62 H180 V42 H240 V22 H300"
            fill="none"
            stroke="#cbf902"
            strokeWidth="2"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <span className="label absolute -top-1 ml-2 text-white/70" style={{ left: `${(marker / 300) * 100}%` }}>
          Refresh
        </span>
      </div>
      <div className="mt-3 flex gap-5">
        <span className="label flex items-center gap-2">
          <span className="h-0.5 w-4 rounded-full bg-acid" />
          Spend
        </span>
        <span className="label flex items-center gap-2">
          <span className="w-4 border-t border-dashed border-white/50" />
          Hook rate
        </span>
      </div>
    </div>
  );
}

const diagrams = { quotes: Quotes, matrix: Matrix, brief: Brief, pyramid: Pyramid, diagnosis: Diagnosis, scale: Scale };

function StageTile({ stage, delay }) {
  const Diagram = diagrams[stage.visual];
  const wide = wideStages.has(stage.id);
  return (
    <Reveal
      as="article"
      delay={delay}
      className={cx(
        "panel group flex flex-col p-2 transition-colors duration-500 hover:border-white/20",
        wide && "lg:col-span-2",
      )}
    >
      <div className="flex items-center gap-3 px-3 pb-3 pt-2.5">
        <span className="label text-white transition-colors duration-500 group-hover:text-acid">{stage.id}</span>
        <span className="h-px flex-1 bg-white/10" />
        <span className="label">{stage.tag}</span>
      </div>

      <div
        className="relative h-[176px] overflow-hidden rounded-xl border border-white/[0.06] bg-night"
        aria-hidden="true"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_100%,rgb(203_249_2/0.09),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        {Diagram && <Diagram />}
      </div>

      <div className="flex flex-1 flex-col px-3 pb-3 pt-6 sm:px-4 sm:pb-4">
        <h3 className="display text-[1.5rem]">{stage.title}</h3>
        <p className={cx("mb-7 mt-3 text-[0.9375rem] leading-relaxed text-white/65", wide && "max-w-[34rem]")}>
          {stage.body}
        </p>
        <dl className="mt-auto grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
          {stage.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-1.5">
              <dt className="label">{stat.label}</dt>
              <dd className="display text-[1.25rem] text-white">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}

export default function Method() {
  return (
    <Section id="method">
      <Container>
        <SectionHead index="04" label="Method" title={method.title} lede={method.lede} />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {method.stages.map((stage, i) => (
            <StageTile key={stage.id} stage={stage} delay={(i % 3) * 90} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
