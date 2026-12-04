import { CardStack } from "./motion";
import { Fragment, useId } from "react";
import { work } from "../content";
import AdCard from "./AdCard";
import { Button, Chip, Container, CountUp, Reveal, Section, SectionHead, cx, useInView } from "./ui";

const ANGLES = ["Pain", "Curiosity", "Proof", "Mechanism", "Identity", "Objection"];

// One row per hook. 0 = tested, 1 = promising, 2 = the winner.
const MATRIX = [
  [0, 1, 0, 0, 1, 0],
  [1, 0, 2, 1, 0, 0],
  [0, 0, 1, 0, 0, 1],
  [0, 1, 0, 0, 0, 0],
];

const CELL_TONE = [
  "bg-white/[0.05] ring-1 ring-inset ring-white/[0.04]",
  "bg-white/[0.17]",
  "bg-acid shadow-[0_0_28px_rgb(203_249_2/0.45)]",
];

// Retention curves as [seconds, % still watching].
const BEFORE = [[0, 100], [2, 70], [5, 44], [9, 29], [14, 21], [20, 16], [30, 12], [45, 9], [60, 7]];
const AFTER = [[0, 100], [2, 93], [5, 86], [9, 80], [14, 76], [20, 73], [30, 70], [45, 67], [60, 65]];
const CHART_W = 300;
const CHART_H = 180;
const X_TICKS = ["0s", "15s", "30s", "45s", "60s"];
const Y_TICKS = [100, 50, 0];

const toPoint = ([t, v]) => [(t / 60) * CHART_W, (1 - v / 100) * CHART_H];

/** Catmull-Rom spline through the points, as cubic Bezier segments. */
function smoothPath(data) {
  const pts = data.map(toPoint);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const [p1, p2] = [pts[i], pts[i + 1]];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1},${c2},${p2}`;
  }
  return d;
}

const beforePath = smoothPath(BEFORE);
const afterPath = smoothPath(AFTER);
const afterArea = `${afterPath} L${CHART_W},${CHART_H} L0,${CHART_H} Z`;
const afterEnd = toPoint(AFTER.at(-1));

/** "38%" or "4.1x" counts up; anything without a number renders as is. */
function ResultFigure({ value, className }) {
  const match = /^([^\d]*)([\d.]+)(.*)$/.exec(value);
  if (!match) return <span className={className}>{value}</span>;
  const [, prefix, number, suffix] = match;
  return (
    <span className={className}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">
        <CountUp
          to={parseFloat(number)}
          prefix={prefix}
          suffix={suffix}
          decimals={number.split(".")[1]?.length ?? 0}
        />
      </span>
    </span>
  );
}

function Stage({ title, children }) {
  return (
    <div className="flex h-full flex-col rounded-[1rem] border border-white/[0.06] bg-black/40 p-5 sm:p-8">
      <p className="label mb-6 sm:mb-8">{title}</p>
      <div className="flex flex-1 items-center">{children}</div>
    </div>
  );
}

function HookMatrix({ result }) {
  return (
    <div
      role="img"
      aria-label={`Hook matrix: ${ANGLES.length} angles by ${MATRIX.length} hooks. The winning cell reached a ${result.value} hook rate.`}
      className="grid grid-cols-[1.75rem_repeat(6,minmax(0,1fr))] gap-1 sm:gap-1.5"
    >
      <span />
      {ANGLES.map((angle) => (
        <span key={angle} className="flex h-[5.75rem] items-end justify-center pb-2">
          <span className="label rotate-180 whitespace-nowrap [writing-mode:vertical-rl]">{angle}</span>
        </span>
      ))}
      {MATRIX.map((row, r) => (
        <Fragment key={r}>
          <span className="label self-center">H{r + 1}</span>
          {row.map((tone, c) => (
            <span key={c} className={cx("relative h-8 rounded-md sm:h-10 lg:h-14", CELL_TONE[tone])}>
              {tone === 2 && (
                <span className="absolute bottom-[calc(100%+10px)] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-acid px-2.5 py-1 font-mono text-[11px] font-medium text-black shadow-[0_8px_24px_rgb(0_0_0/0.5)]">
                  {result.value} hook rate
                  <span className="absolute left-1/2 top-full size-2 -translate-x-1/2 -translate-y-1 rotate-45 bg-acid" />
                </span>
              )}
            </span>
          ))}
        </Fragment>
      ))}
    </div>
  );
}

function MatrixVisual({ item }) {
  return (
    <Stage title="Angle by hook test">
      <div className="min-w-0 flex-1">
        <HookMatrix result={item.result} />
      </div>
      <AdCard
        variant="notes"
        label="The winning hook, briefed as a notes-style ad"
        className="relative z-10 ml-1 w-[24%] max-w-[150px] shrink-0 translate-y-4 rotate-[5deg] self-end sm:-ml-2 sm:w-[27%]"
      />
    </Stage>
  );
}

function RetentionChart({ result }) {
  const [ref, inView] = useInView({ threshold: 0.35 });
  const gradientId = useId();
  return (
    <div
      ref={ref}
      role="img"
      aria-label={`Retention over 60 seconds. The original edit falls under 20%; the new cut holds at ${result.value}.`}
      className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-2"
    >
      <div className="relative">
        {Y_TICKS.map((tick) => (
          <span
            key={tick}
            className="label absolute right-0 -translate-y-1/2"
            style={{ top: `${100 - tick}%` }}
          >
            {tick}%
          </span>
        ))}
      </div>

      <div className="relative aspect-[5/3] lg:aspect-[5/4]">
        <svg
          viewBox={`0 0 ${CHART_W} ${CHART_H}`}
          className="absolute inset-0 size-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="var(--color-acid)" stopOpacity="0.18" />
              <stop offset="100%" stopColor="var(--color-acid)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 0.25, 0.5, 0.75, 1].map((f) => (
            <line
              key={f}
              x1="0"
              x2={CHART_W}
              y1={f * CHART_H}
              y2={f * CHART_H}
              stroke="rgb(255 255 255 / 0.1)"
              strokeDasharray={f === 1 ? undefined : "2 5"}
            />
          ))}
          <path
            d={afterArea}
            fill={`url(#${gradientId})`}
            className={cx("transition-opacity delay-700 duration-1000", inView ? "opacity-100" : "opacity-0")}
          />
          <path d={beforePath} fill="none" stroke="rgb(255 255 255 / 0.3)" strokeWidth="2" strokeLinecap="round" />
          <path
            d={afterPath}
            fill="none"
            stroke="var(--color-acid)"
            strokeWidth="3"
            strokeLinecap="round"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={inView ? 0 : 1}
            className="transition-[stroke-dashoffset] duration-[1800ms] ease-out-soft"
          />
          <circle
            cx={afterEnd[0]}
            cy={afterEnd[1]}
            r="5"
            fill="var(--color-acid)"
            className={cx("transition-opacity delay-[1500ms] duration-500", inView ? "opacity-100" : "opacity-0")}
          />
        </svg>

        <span
          className="absolute right-0 flex -translate-y-[calc(100%+12px)] items-baseline gap-2"
          style={{ top: `${(afterEnd[1] / CHART_H) * 100}%` }}
        >
          <span className="label">After</span>
          <span className="figure text-[1.375rem] text-acid">{result.value}</span>
        </span>
        <span
          className="label absolute right-0 -translate-y-[calc(100%+8px)]"
          style={{ top: `${(toPoint(BEFORE.at(-1))[1] / CHART_H) * 100}%` }}
        >
          Before
        </span>
      </div>

      <span />
      <div className="mt-3 flex justify-between">
        {X_TICKS.map((tick) => (
          <span key={tick} className="label">
            {tick}
          </span>
        ))}
      </div>
    </div>
  );
}

function RetentionVisual({ item }) {
  return (
    <Stage title="Audience retention">
      <div className="min-w-0 flex-1">
        <RetentionChart result={item.result} />
      </div>
      <AdCard
        variant="ugc"
        label="The re-cut UGC ad"
        className="ml-4 w-[24%] max-w-[136px] shrink-0 -rotate-[4deg] self-center sm:ml-6"
      />
    </Stage>
  );
}

const VISUALS = { matrix: MatrixVisual, retention: RetentionVisual };

function Detail({ term, children }) {
  return (
    <div className="grid gap-2 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-6">
      <dt className="label pt-1">{term}</dt>
      <dd className="text-[0.9375rem] leading-relaxed text-white/70">{children}</dd>
    </div>
  );
}

function FeaturedCase({ item, flip }) {
  const Visual = VISUALS[item.visual];
  return (
    <Reveal
      as="article"
      className="panel grid overflow-hidden transition-colors duration-500 hover:border-white/15 lg:grid-cols-2"
    >
      <div className="flex flex-col p-6 sm:p-10 lg:p-12">
        <p className="label">{item.niche}</p>
        <h3 className="display mt-4 text-[clamp(1.7rem,3vw,2.6rem)]">{item.title}</h3>

        <dl className="mt-8 grid gap-6">
          <Detail term="Problem">{item.problem}</Detail>
          <Detail term="The move">{item.move}</Detail>
        </dl>

        <ul className="mt-8 flex flex-wrap gap-2">
          {item.chips.map((chip) => (
            <li key={chip}>
              <Chip>{chip}</Chip>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-10">
          <div className="flex flex-wrap items-end gap-x-6 gap-y-3 border-t border-white/10 pt-8">
            <ResultFigure value={item.result.value} className="figure text-[clamp(4.5rem,7vw,6rem)] text-acid" />
            <p className="max-w-[13rem] pb-2 text-[0.9375rem] leading-snug text-white/65">{item.result.label}</p>
          </div>
        </div>
      </div>

      {Visual && (
        <div className={cx("p-2 sm:p-3", flip && "lg:order-first")}>
          <Visual item={item} />
        </div>
      )}
    </Reveal>
  );
}

function MoreCase({ item, delay }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className="panel flex flex-col p-6 transition-colors duration-500 hover:border-white/15 sm:p-8"
    >
      <p className="label">{item.niche}</p>
      <h3 className="display mt-4 text-[clamp(1.5rem,2.2vw,1.9rem)]">{item.title}</h3>
      <p className="label mt-7">The move</p>
      <p className="mt-2 text-[0.9375rem] leading-relaxed text-white/70">{item.move}</p>
      <div className="mt-auto pt-8">
        <div className="flex items-end justify-between gap-6 border-t border-white/10 pt-6">
          <p className="max-w-[12rem] text-[0.9375rem] leading-snug text-white/65">{item.result.label}</p>
          <ResultFigure value={item.result.value} className="figure shrink-0 text-[clamp(3rem,5vw,3.75rem)] text-acid" />
        </div>
      </div>
    </Reveal>
  );
}

export default function Work() {
  return (
    <Section id="work" tabIndex={-1} className="focus:outline-none">
      <Container>
        <SectionHead index="01" label="Selected work" title={work.title} lede={work.lede} />

        <CardStack className="grid gap-6 lg:gap-8">
          {work.featured.map((item, i) => (
            <div key={item.id} className="stack-card rounded-[1.25rem] bg-night">
              <FeaturedCase item={item} flip={i % 2 === 1} />
            </div>
          ))}
        </CardStack>

        <div className="mt-20 lg:mt-28">
          <Reveal className="mb-6 flex items-center gap-4">
            <p className="label shrink-0">Outside ecom</p>
            <span className="h-px flex-1 bg-white/10" aria-hidden="true" />
          </Reveal>
          <div className="grid gap-5 md:grid-cols-2 lg:gap-8">
            {work.more.map((item, i) => (
              <MoreCase key={item.id} item={item} delay={i * 90} />
            ))}
          </div>
        </div>

        <Reveal className="mt-16 flex flex-col items-start gap-5 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between lg:mt-20">
          <p className="text-lg text-white/80">Want this for your account?</p>
          <Button href="#contact">Get a free creative audit</Button>
        </Reveal>
      </Container>
    </Section>
  );
}
