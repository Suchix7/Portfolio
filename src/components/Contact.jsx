import { useEffect, useRef, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { Reveal, Container, SplitWords, cx, useInView } from "./ui";
import AuditForm from "./AuditForm";
import { contact, nav, site } from "../content";

const city = site.location.split(",")[0];

const clockFormat = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: site.timeZone,
});

const slabGrid = {
  backgroundImage:
    "linear-gradient(rgb(0 0 0 / 0.07) 1px, transparent 1px), linear-gradient(90deg, rgb(0 0 0 / 0.07) 1px, transparent 1px)",
  backgroundSize: "56px 56px",
  maskImage: "radial-gradient(ellipse 70% 80% at 85% 0%, #000 10%, transparent 70%)",
};

function useLocalTime() {
  const [time, setTime] = useState(() => clockFormat.format(new Date()));
  useEffect(() => {
    const timer = setInterval(() => setTime(clockFormat.format(new Date())), 30_000);
    return () => clearInterval(timer);
  }, []);
  return time;
}

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  const Icon = copied ? Check : Copy;

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex h-14 max-w-full items-center gap-3 rounded-full border border-black/20 px-6 text-left transition-colors duration-300 hover:border-black/60 hover:bg-black/5 focus-visible:outline-black"
    >
      <Icon className="size-4 shrink-0" aria-hidden="true" />
      <span className="min-w-0 truncate text-[0.9375rem] font-medium">{site.email}</span>
      <span aria-live="polite" className="shrink-0 max-sm:sr-only font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-black/65">
        {copied ? "Copied" : "Copy email"}
      </span>
    </button>
  );
}

function Slab() {
  const [ref, inView] = useInView();
  const leadWords = contact.title.lead.split(" ").length;
  return (
    <section
      ref={ref}
      aria-labelledby="contact-title"
      className={cx("contact-slab relative overflow-hidden rounded-[2rem] bg-acid text-black", inView && "is-in")}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={slabGrid} />
      <div className="relative grid gap-14 px-6 py-16 sm:px-12 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:px-16 lg:py-24">
        <div className="lg:col-span-6">
          <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-black/65">08 / Contact</p>
          <h2 id="contact-title" className="display split mt-8 max-w-[12ch] text-[clamp(2.75rem,6.4vw,6rem)]">
            <SplitWords text={contact.title.lead} />
            <SplitWords text={contact.title.accent} start={leadWords} className="accent text-black" />
          </h2>
          <p className="mt-8 max-w-md text-[1.0625rem] leading-relaxed text-black/70 sm:text-lg">{contact.lede}</p>
          <div className="mt-8">
            <CopyEmail />
          </div>
          <p className="mt-5 text-[0.9375rem] text-black/65">{contact.note}</p>
        </div>

        <Reveal delay={200} className="lg:col-span-6 lg:pt-14">
          <AuditForm />
        </Reveal>
      </div>
    </section>
  );
}

function FooterColumn({ title, className, children }) {
  return (
    <div className={className}>
      <p className="label mb-4">{title}</p>
      {children}
    </div>
  );
}

// Padded so each link is a comfortable tap target on touch screens.
const linkClass = "inline-flex items-center gap-1.5 py-2 text-[0.9375rem] text-white/70 transition-colors duration-300 hover:text-white";

function Footer() {
  const time = useLocalTime();
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden pt-20 sm:pt-24">
      <Container>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          <div className="sm:col-span-2 lg:col-span-5">
            <p className="display text-[1.75rem]">{site.name}</p>
            <p className="mt-2 text-[0.9375rem] text-white/60">{site.role}</p>
          </div>

          <FooterColumn title="Pages" className="lg:col-span-2">
            <ul className="-my-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title="Elsewhere" className="lg:col-span-2">
            <ul className="-my-2">
              {site.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cx(linkClass, "group")}
                  >
                    {social.name}
                    <ArrowUpRight
                      className="size-3.5 text-white/40 transition-[transform,color] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-acid"
                      aria-hidden="true"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </FooterColumn>

          <FooterColumn title="Local time" className="lg:col-span-3">
            <p className="flex items-center gap-3">
              <span className="animate-pulse-dot inline-block size-2 rounded-full bg-acid" aria-hidden="true" />
              <time className="figure text-[2rem] tabular-nums">{time}</time>
            </p>
            <p className="mt-2 text-[0.9375rem] text-white/60">{city}</p>
          </FooterColumn>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-4 border-t border-white/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label">
            &copy; {year} {site.name}
          </p>
          <a href="#top" className="label -my-3 inline-flex items-center gap-2 self-start py-3 transition-colors duration-300 hover:text-white sm:self-auto">
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </Container>

      <p
        aria-hidden="true"
        className="display pointer-events-none -mb-[0.12em] mt-6 select-none whitespace-nowrap text-center text-[clamp(3.5rem,12.5vw,15rem)] leading-[0.8] text-white/[0.07]"
      >
        {site.name}
      </p>
    </footer>
  );
}

export default function Contact() {
  return (
    <div id="contact" className="relative pt-12 sm:pt-16">
      <Container>
        <Slab />
      </Container>
      <Footer />
    </div>
  );
}
