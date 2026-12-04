import { Check } from "lucide-react";
import { services } from "../content";
import AuditSample from "./AuditSample";
import { Section, Container, SectionHead, Reveal, Button, cx } from "./ui";

function OfferCard({ offer, delay }) {
  const lime = offer.featured;
  return (
    <Reveal
      as="article"
      delay={delay}
      className={cx(
        // On desktop each card is a subgrid over four shared rows, so the
        // pitch, the list hairline and the button line up across all three.
        "flex flex-col rounded-[1.25rem] p-7 sm:p-8 lg:row-span-4 lg:grid lg:grid-rows-subgrid lg:gap-y-0",
        lime ? "bg-acid text-black [&_a:focus-visible]:outline-black" : "panel",
      )}
    >
      <div>
        <p className={cx("label flex items-center gap-2.5", lime && "text-black/65")}>
          <span className={cx("inline-block size-1.5", lime ? "bg-black" : "bg-white/40")} aria-hidden="true" />
          {offer.price}
        </p>
        <h3 className="display mt-5 text-[2.25rem]">{offer.name}</h3>
      </div>

      <p className={cx("mt-4 text-[1rem] leading-relaxed", lime ? "text-black/75" : "text-white/65")}>
        {offer.pitch}
      </p>

      <ul className={cx("mt-7 flex flex-col gap-3.5 border-t pt-7", lime ? "border-black/15" : "border-white/10")}>
        {offer.includes.map((item) => (
          <li key={item} className="flex items-start gap-3 text-[0.9375rem] leading-snug">
            <span
              className={cx(
                "mt-px grid size-5 shrink-0 place-items-center rounded-full",
                lime ? "bg-black text-acid" : "bg-acid/10 text-acid",
              )}
              aria-hidden="true"
            >
              <Check className="size-3" strokeWidth={3} />
            </span>
            <span className={lime ? "text-black/85" : "text-white/80"}>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-9 lg:mt-0">
        <Button href="#contact" variant={lime ? "dark" : "ghost"} className="w-full">
          {offer.cta}
        </Button>
      </div>
    </Reveal>
  );
}

export default function Services() {
  return (
    <Section id="services">
      <Container>
        <SectionHead index="05" label="Services" title={services.title} lede={services.lede} />
        <AuditSample />
        <div className="grid gap-4 lg:grid-cols-2">
          {services.offers.map((offer, i) => (
            <OfferCard key={offer.id} offer={offer} delay={i * 90} />
          ))}
        </div>
      </Container>
    </Section>
  );
}
