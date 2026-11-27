import { ScrubText } from "./motion";
import { Reveal, Section, Container, SectionHead } from "./ui";
import { about } from "../content";
import Rhythm from "./Rhythm";

function Principles() {
  return (
    <ol className="mt-14 border-t border-white/10 lg:mt-20">
      {about.principles.map((principle, i) => (
        <Reveal
          as="li"
          key={principle.title}
          delay={i * 90}
          className="grid grid-cols-[2.75rem_1fr] gap-x-4 border-b border-white/10 py-7 sm:grid-cols-[4rem_1fr] sm:py-8"
        >
          <span className="label pt-1.5 text-acid">{String(i + 1).padStart(2, "0")}</span>
          <div>
            <h3 className="text-[1.1875rem] font-medium leading-snug tracking-[-0.01em] text-white sm:text-xl">
              {principle.title}
            </h3>
            <p className="mt-2 max-w-[52ch] text-[0.9375rem] leading-relaxed text-white/60 sm:text-base">
              {principle.body}
            </p>
          </div>
        </Reveal>
      ))}
    </ol>
  );
}

export default function About() {
  return (
    <Section id="about">
      <Container>
        <SectionHead index="06" label="About" title={about.title} />

        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal className="space-y-6">
              <ScrubText
                text={about.paragraphs[0]}
                className="text-[clamp(1.35rem,2.5vw,1.9rem)] leading-[1.35] tracking-[-0.015em] text-white"
              />
              <p className="text-[1.0625rem] leading-relaxed text-white/65 sm:text-lg">
                {about.paragraphs[1]}
              </p>
            </Reveal>
            <Principles />
          </div>

          <Reveal delay={120} className="lg:col-span-5">
            <Rhythm />
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
