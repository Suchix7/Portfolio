import { ScrubText } from "./motion";
import { Reveal, Section, Container, SectionHead, cx } from "./ui";
import { about, site } from "../content";

// The card beside the bio: who, availability, and the plain facts.
function Profile() {
  return (
    <article aria-label={about.rhythm.title} className="panel p-6 sm:p-8">
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-4 border-b border-white/10 pb-6">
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
        <p className="label flex items-center gap-2.5 whitespace-nowrap">
          <span className="animate-pulse-dot inline-block size-2 rounded-full bg-acid" aria-hidden="true" />
          <span>{about.rhythm.status}</span>
        </p>
      </header>

      <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-5">
        {about.facts.map((fact, i) => (
          <div key={fact.label} className={cx(i === about.facts.length - 1 && i % 2 === 0 && "col-span-2")}>
            <dt className="label">{fact.label}</dt>
            <dd className="mt-1.5 text-[0.9375rem] leading-snug text-white/85">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}

export default function About() {
  return (
    <Section id="about">
      <Container>
        <SectionHead index="06" label="About" title={about.title} />

        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          <Reveal className="space-y-6 lg:col-span-7">
            <ScrubText
              text={about.paragraphs[0]}
              className="text-[clamp(1.35rem,2.5vw,1.9rem)] leading-[1.35] tracking-[-0.015em] text-white"
            />
            <p className="text-[1.0625rem] leading-relaxed text-white/65 sm:text-lg">{about.paragraphs[1]}</p>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <Profile />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
