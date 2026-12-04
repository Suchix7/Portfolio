import { renderToString } from "react-dom/server";
import App from "./App.jsx";
import { about, anatomy, auditSample, faq, hero, method, services, site, work } from "./content";

// The free audit is shown on the page as its own panel, but it is still an offer.
const offers = [auditSample, ...services.offers];

// Build-time only (see scripts/prerender.mjs). Renders the page to HTML so
// crawlers and link previews get real content without running JavaScript,
// and derives structured data from the same copy the page shows.

const ORIGIN = "https://www.sujalchitrakar.com.np";

export const render = () => renderToString(<App />);

export const jsonLd = () => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${ORIGIN}/#website`,
      url: `${ORIGIN}/`,
      name: `${site.name}, ${site.role}`,
      inLanguage: "en",
    },
    {
      "@type": "Person",
      "@id": `${ORIGIN}/#person`,
      name: site.name,
      url: `${ORIGIN}/`,
      image: `${ORIGIN}/og-image.png`,
      jobTitle: site.role,
      description: about.paragraphs.join(" "),
      email: `mailto:${site.email}`,
      address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" },
      sameAs: site.socials.map((s) => s.url),
      knowsAbout: [
        "Creative strategy",
        "Meta ads",
        "Ecommerce advertising",
        "Direct-to-consumer marketing",
        "AI video ads",
        "Video sales letters",
        "Creative testing",
        "Voice-of-customer research",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${ORIGIN}/#service`,
      name: `${site.name}: creative strategy for ecom brands`,
      url: `${ORIGIN}/`,
      image: `${ORIGIN}/og-image.png`,
      description: hero.lede,
      provider: { "@id": `${ORIGIN}/#person` },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Services",
        itemListElement: offers.map((offer) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: offer.name, description: offer.pitch },
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${ORIGIN}/#faq`,
      mainEntity: faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
});

/** Plain-text summary for AI assistants and answer engines (/llms.txt). */
export const llmsTxt = () =>
  [
    `# ${site.name}, ${site.role}`,
    "",
    `> ${hero.lede}`,
    "",
    "## About",
    ...about.paragraphs,
    "",
    "## Services",
    ...offers.map((o) => `- ${o.name} (${o.price}): ${o.pitch}`),
    "",
    "## Method",
    ...method.stages.map((s) => `${s.id}. ${s.title}: ${s.body}`),
    "",
    "## What every ad decides",
    ...anatomy.parts.map((p) => `- ${p.name}: ${p.body}`),
    "",
    "## Formats",
    ...anatomy.formats.map((f) => `- ${f.name}: ${f.job}. Use it when: ${f.when}`),
    "",
    "## Selected results",
    ...[...work.featured, ...work.more].map((c) => `- ${c.niche}: ${c.title}. ${c.result.value} ${c.result.label}.`),
    "",
    "## FAQ",
    ...faq.items.flatMap((i) => [`### ${i.q}`, i.a, ""]),
    "## Contact",
    `- Website: ${ORIGIN}/`,
    `- Email: ${site.email}`,
    ...site.socials.map((s) => `- ${s.name}: ${s.url}`),
    "",
  ].join("\n");
