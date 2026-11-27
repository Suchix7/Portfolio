import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { Reveal, Section, Container, SectionHead, Button, cx } from "./ui";
import { faq, site } from "../content";

function FaqItem({ item, open, onToggle }) {
  const id = useId();
  const buttonId = `${id}-q`;
  const panelId = `${id}-a`;

  return (
    <div className="border-b border-white/10">
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="group flex w-full items-start justify-between gap-6 py-6 text-left sm:py-7"
        >
          <span
            className={cx(
              "text-[1.125rem] font-medium leading-snug tracking-[-0.01em] transition-colors duration-300 sm:text-[1.25rem]",
              open ? "text-white" : "text-white/80 group-hover:text-white",
            )}
          >
            {item.q}
          </span>
          <span
            aria-hidden="true"
            className={cx(
              "mt-0.5 grid size-8 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color,color] duration-300",
              open
                ? "rotate-45 border-acid bg-acid text-black"
                : "border-white/15 text-white/70 group-hover:border-white/40 group-hover:text-white",
            )}
          >
            <Plus className="size-4" strokeWidth={1.75} />
          </span>
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        inert={!open}
        className={cx(
          "grid transition-[grid-template-rows,opacity] duration-500 ease-out-soft",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <p className="max-w-[60ch] pb-7 pr-12 text-base leading-relaxed text-white/65">{item.a}</p>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <Section id="faq">
      <Container>
        <SectionHead index="07" label="FAQ" title={faq.title} />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal as="aside" className="order-last lg:order-none lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="display text-[1.75rem] sm:text-[2rem]">Something else?</p>
              <p className="mt-3 max-w-xs text-[0.9375rem] leading-relaxed text-white/60">{site.email}</p>
              <Button href={`mailto:${site.email}`} variant="ghost" className="mt-6">
                Email me
              </Button>
            </div>
          </Reveal>

          <Reveal delay={100} className="border-t border-white/10 lg:col-span-8">
            {faq.items.map((item, i) => (
              <FaqItem
                key={item.q}
                item={item}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
