// ------------------------------------------------------------------
// All site copy and numbers live here. Edit this file to change what
// the site says; the components only handle layout.
//
// Figures marked CONFIRM were carried over from the previous version
// of the site or drafted for you. Check them before you publish.
// ------------------------------------------------------------------

const email = "chitrakarsujal7@gmail.com";

const auditSubject = "Creative audit request";
const auditBody = `Hi Sujal,

I'd like a free creative audit of our ads.

Brand / website:
Ad library or account link:
Current monthly Meta spend:
Biggest creative problem right now:

Thanks,`;

export const site = {
  name: "Sujal Chitrakar",
  role: "Creative Strategist",
  location: "Kathmandu, Nepal",
  timeZone: "Asia/Kathmandu",
  email,
  // Where the audit form sends. FormSubmit forwards each request to the
  // inbox above with no account or backend; the very first submission
  // triggers a one-time activation email you have to click. Set a
  // VITE_FORM_ENDPOINT env var to use another service (Formspree etc.), or
  // set this to "" to make the form open a pre-filled email instead.
  formEndpoint: import.meta.env.VITE_FORM_ENDPOINT ?? `https://formsubmit.co/ajax/${email}`,
  // Paste a Calendly link here to show a "book a call" option. Empty hides it.
  bookingUrl: "",
  auditMailto: `mailto:${email}?subject=${encodeURIComponent(auditSubject)}&body=${encodeURIComponent(auditBody)}`,
  socials: [
    { name: "LinkedIn", url: "https://linkedin.com/in/sujal-chitrakar" },
    { name: "Instagram", url: "https://www.instagram.com/sujal_chitrakar" },
    { name: "GitHub", url: "https://github.com/Suchix7" },
  ],
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "Anatomy", href: "#anatomy" },
  { label: "Method", href: "#method" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  eyebrow: "AI-native creative strategist for ecom brands",
  // Rendered as: {titleLead} <accent>{titleAccent}</accent>
  titleLead: "I find the ads your brand",
  titleAccent: "scales on.",
  lede: "Customer research, angles and structured tests for DTC brands on Meta, built into AI-made VSLs, song ads and mini-dramas. $3M+ in revenue generated so far, without betting the budget on hunches.",
  primaryCta: "Get a free creative audit",
  secondaryCta: "See the work",
  // CONFIRM: "$3M+" is described here as revenue generated for brands.
  stats: [
    { count: { to: 3, prefix: "$", suffix: "M+" }, label: "Revenue generated for brands" },
    { count: { to: 4.5, decimals: 1, suffix: "x" }, label: "Peak ROAS" },
    { count: { to: 2, suffix: "x" }, label: "Meta spend scaled, CPA held" },
  ],
};

export const formats = [
  "AI VSLs",
  "AI song ads",
  "AI dramas",
  "Static ads",
  "Us vs. them",
  "Advertorials",
  "Listicles",
  "Hook testing",
  "Scripts",
  "Angle maps",
];

// CONFIRM: these four cases and their numbers come from the previous
// site. Replace niche labels with brand names if clients allow it.
// `visual` picks the coded mockup shown beside the case.
export const work = {
  title: { lead: "Problems I was hired to fix, and", accent: "what moved." },
  lede: "Each one started with a number going the wrong way. Brands are anonymised; the diagnosis and the result are not.",
  featured: [
    {
      id: "hook-matrix",
      niche: "DTC supplements",
      title: "Creative was burning out every ten days",
      problem:
        "Winners fatigued in 9 to 11 days. The team kept shipping variations of the same idea and CPA climbed with each one.",
      move: "Mapped six distinct angles from customer reviews, then tested hooks one variable at a time so each result explained itself.",
      result: { value: "38%", label: "Hook rate on the winning opener" },
      chips: ["6-angle hook matrix", "Isolated variable tests", "Review mining"],
      visual: "matrix",
    },
    {
      id: "retention",
      niche: "DTC footwear and apparel",
      title: "Nobody was watching past the first third",
      problem:
        "Standard edits held under 20% of the video. Viewers were gone before the product had a chance to make its case.",
      move: "Rebuilt the edit around pattern interrupts and caption pacing, so there is a new reason to keep watching every few seconds.",
      result: { value: "65%", label: "Average retention on the new cut" },
      chips: ["Pattern-interrupt cutdowns", "Caption pacing", "Hook, retain, reward"],
      visual: "retention",
    },
  ],
  more: [
    {
      id: "spend-ceiling",
      niche: "SaaS analytics",
      title: "CPA jumped 40% past $3k a day",
      move: "Mechanism-led hook with a social proof pillar behind it.",
      result: { value: "4.1x", label: "ROAS at twice the spend" },
    },
    {
      id: "vsl-spine",
      niche: "High-ticket coaching",
      title: "Cold traffic left before the offer",
      move: "Restructured the VSL on a hook, retain, reward spine.",
      result: { value: "34%", label: "Hold rate" },
    },
  ],
};

export const splitTest = {
  title: { lead: "Same offer, same budget.", accent: "Pick the winner." },
  lede: "One variable isolated: the creative. Choose the ad you would put spend behind, then see how each scored once the test ran.",
  options: [
    {
      id: "A",
      adVariant: "polished",
      name: "The brand film",
      description: "Studio lighting, slow motion, a tagline. Looks expensive.",
      verdict: "Lost",
      won: false,
      metrics: [
        { label: "Hook rate", value: "14%" },
        { label: "Hold rate", value: "6%" },
        { label: "CPA", value: "$48.50" },
      ],
      why: "It looks like an ad, so the feed scrolls past it. A 14% hook rate means most people never saw the product at all.",
    },
    {
      id: "B",
      adVariant: "ugc",
      name: "The 3-second pain hook",
      description: "Shot on a phone. Opens on the problem in the customer's own words.",
      verdict: "Won",
      won: true,
      metrics: [
        { label: "Hook rate", value: "38%" },
        { label: "Hold rate", value: "31%" },
        { label: "CPA", value: "$19.20" },
      ],
      why: "It stops the scroll and then earns the next fifteen seconds. Meta rewards that pair with cheaper delivery.",
    },
  ],
  feedback: {
    right: "Right call. Spend scales on customer psychology, not production value.",
    wrong: "Most people pick this one. Polish reads as an ad, and ads get skipped.",
  },
};

// What goes into a single ad. `spot` is where the numbered marker sits
// beside the example creative, as percentages of the card (below 0 or
// above 100 on x puts it in the gutter, clear of the ad itself).
export const anatomy = {
  title: { lead: "Every ad that scales makes", accent: "five decisions." },
  lede: "Most accounts only test the hook. The other four are usually where the money is.",
  example: {
    callout: "Coffee drinkers",
    hook: "Still crashing at 3pm? It isn't the caffeine.",
    proof: "4.8 from 2,000+ reviews",
  },
  parts: [
    {
      id: "callout",
      name: "The ICP call-out",
      body: "Name who it is for before anything else. The right person stops because it is about them, the wrong person scrolls on, and Meta learns who to find more of.",
      test: "Test: who you name, and how narrowly.",
      spot: { x: -7, y: 20 },
    },
    {
      id: "hook",
      name: "The hook",
      body: "Three seconds to earn the next ten. The line and the visual are separate variables, so they get tested separately.",
      test: "Test: the claim, the question, the first frame.",
      spot: { x: -7, y: 33 },
    },
    {
      id: "format",
      name: "The format",
      body: "The same angle is a different ad as a VSL, a song, a short drama or a static. Format decides whether it reads as content or gets skipped as an ad.",
      test: "Test: one angle across three formats.",
      spot: { x: 107, y: 7 },
    },
    {
      id: "proof",
      name: "Proof and mechanism",
      body: "Why it works and why to believe it. A demo, a comparison, a review, a number. Without it the hook is only a promise.",
      test: "Test: which proof does the convincing.",
      spot: { x: 107, y: 86 },
    },
    {
      id: "cta",
      name: "The offer and CTA",
      body: "What they get and what to do next, matched to how much they already know. Cold audiences need a reason, warm ones need a nudge.",
      test: "Test: the offer framing, then the button.",
      spot: { x: -7, y: 94 },
    },
  ],
  formatsTitle: "Formats are tools. Each has a job.",
  formats: [
    { name: "AI VSL", job: "The full argument", when: "The purchase takes real consideration." },
    { name: "AI song ad", job: "A hook that stays in the ear", when: "Every claim in the category sounds the same." },
    { name: "AI drama", job: "Attention the story earns", when: "Cold audiences skip anything that looks like an ad." },
    { name: "Native static", job: "Fast, cheap angle tests", when: "You need to learn which message lands." },
    { name: "Us vs. them", job: "Win the comparison", when: "They are already shopping the category." },
    { name: "Advertorial or listicle", job: "Educate before the page", when: "The product needs explaining." },
  ],
};

export const auditForm = {
  title: "Request your audit",
  fields: {
    name: "Your name",
    email: "Work email",
    brand: "Brand website",
    spend: "Monthly Meta spend",
    problem: "Biggest creative problem right now",
  },
  spendOptions: ["Under $10k", "$10k to $50k", "$50k to $150k", "$150k or more"],
  submit: "Send audit request",
  sending: "Sending",
  success: {
    title: "Got it. Thank you.",
    body: "I'll reply within 24 hours with what I'd test first.",
  },
  mailFallback: "Your email app should have opened with the request filled in. Press send there to finish.",
  error: "That didn't send. Email me directly and I'll pick it up.",
  booking: "Prefer to talk? Book a 20-minute call",
};

// `visual` picks the small coded diagram on each tile.
export const method = {
  title: { lead: "A system, so results are", accent: "repeatable." },
  lede: "Every account runs through the same six stages. Nothing gets scaled on a hunch, and every test leaves you knowing more than before.",
  stages: [
    {
      id: "01",
      tag: "Research",
      title: "Start with the customer's words",
      body: "Reviews, comments, support tickets and competitor ads, mined for the exact phrases buyers already use. That becomes three to five messaging pillars.",
      stats: [
        { value: "150+", label: "Phrases pulled" },
        { value: "3 to 5", label: "Pillars" },
      ],
      visual: "quotes",
    },
    {
      id: "02",
      tag: "Angles",
      title: "Map angles, then hooks",
      body: "Each pillar branches into angles: pain, curiosity, proof, mechanism. Each angle gets several hooks built only to win the first three seconds.",
      stats: [
        { value: "2 to 4", label: "Angles per pillar" },
        { value: "3 to 6", label: "Hooks per angle" },
      ],
      visual: "matrix",
    },
    {
      id: "03",
      tag: "Production",
      title: "Script it, then build it with AI",
      body: "Scripts and storyboards on a hook, retain, reward spine, then produced with AI video, voice and music. No shoot days, so a concept is a testable cut within days.",
      stats: [
        { value: "< 5 days", label: "Script to cut" },
        { value: "VSL, song, drama", label: "AI formats" },
      ],
      visual: "brief",
    },
    {
      id: "04",
      tag: "Testing",
      title: "Test one variable at a time",
      body: "Hooks first, then value proposition, then CTA. A result is never ambiguous about what caused it.",
      stats: [
        { value: "30%+", label: "Hook rate target" },
        { value: "10%+", label: "Hold rate target" },
      ],
      visual: "pyramid",
    },
    {
      id: "05",
      tag: "Diagnosis",
      title: "Read what the numbers mean",
      body: "Weak hook rate with strong hold rate means fix the opener, not the story. It all goes into a running audit, so the next brief starts from evidence.",
      stats: [
        { value: "Weekly", label: "Creative audit" },
        { value: "Re-cut", label: "Before a rebuild" },
      ],
      visual: "diagnosis",
    },
    {
      id: "06",
      tag: "Scale",
      title: "Scale winners, refresh early",
      body: "Winners get budget while the next round is already in production. Hook rate decay is the early warning, long before CPA spikes.",
      stats: [
        { value: "Bi-weekly", label: "Refresh cadence" },
        { value: "Hook decay", label: "Fatigue signal" },
      ],
      visual: "scale",
    },
  ],
};

// CONFIRM: offers and deliverables are drafted from the old site's
// process copy. Adjust scope, add pricing or durations if you want them.
export const services = {
  title: { lead: "Three ways to", accent: "work together." },
  lede: "Start small. If the audit is useful, the rest is an easy decision.",
  offers: [
    {
      id: "audit",
      name: "Creative audit",
      price: "Free",
      pitch: "A short teardown of the ads you are running now.",
      includes: [
        "What is fatiguing and why",
        "Angles your account is missing",
        "Three tests to run next",
        "Reply within 24 hours",
      ],
      cta: "Request an audit",
      featured: false,
    },
    {
      id: "sprint",
      name: "Strategy sprint",
      price: "One-off project",
      pitch: "The research, the angle map and the first scripts, ready to produce.",
      includes: [
        "Voice-of-customer research",
        "Messaging pillars and angle map",
        "Hook matrix for each angle",
        "Production-ready scripts and storyboards",
        "A testing roadmap",
      ],
      cta: "Scope a sprint",
      featured: true,
    },
    {
      id: "embedded",
      name: "Embedded strategist",
      price: "Monthly",
      pitch: "I run the creative system inside your team, week after week.",
      includes: [
        "Everything in the sprint",
        "Weekly creative audit",
        "Fresh AI-made creative every two weeks",
        "Test design and readouts",
        "Fatigue tracking before CPA moves",
      ],
      cta: "Talk about a retainer",
      featured: false,
    },
  ],
};

export const about = {
  title: { lead: "Strategy first.", accent: "Then the ad." },
  paragraphs: [
    "I'm Sujal. I came to marketing from tech, so I run creative the way an engineer would: research in, hypotheses out, and every test built to explain itself.",
    "Most of what I ship is made with AI: VSLs, song ads and short dramas, with no shoot days in between. AI is how an idea gets made in days. The strategy underneath is still why it works.",
  ],
  principles: [
    {
      title: "The customer writes the best copy",
      body: "The winning hook is usually already sitting in a review.",
    },
    {
      title: "One variable or it didn't happen",
      body: "A test you can't explain is a test you can't repeat.",
    },
    {
      title: "AI makes it fast. Strategy makes it work.",
      body: "Speed only matters if the angle was right to begin with.",
    },
  ],
  // The card beside the bio. CONFIRM the timings match how you work.
  rhythm: {
    title: "What working together looks like",
    status: "Taking on new brands",
    steps: [
      {
        when: "Within 24 hours",
        what: "Your audit lands",
        detail: "What is fatiguing, which angles are missing, and three tests to run next.",
      },
      {
        when: "Week one",
        what: "First concepts in testing",
        detail: "Customer research done, angles mapped, the first hooks live with spend behind them.",
      },
      {
        when: "Every week",
        what: "A creative audit",
        detail: "What won, what lost and why, read from hook rate and hold rate.",
      },
      {
        when: "Every two weeks",
        what: "Fresh creative, before fatigue",
        detail: "The next round is in production while the current winners still have room to scale.",
      },
    ],
  },
  facts: [
    { label: "Based in", value: "Kathmandu, Nepal" },
    { label: "Focus", value: "Ecom and DTC on Meta" },
    { label: "Formats", value: "AI VSLs, songs, dramas" },
    { label: "Background", value: "Tech, then marketing" },
  ],
};

// CONFIRM: answers are drafted from the old site's copy.
export const faq = {
  title: { lead: "Questions brands", accent: "usually ask." },
  items: [
    {
      q: "Who do you work best with?",
      a: "Ecom and DTC brands that already spend on Meta and feel that creative, not media buying, is the bottleneck. If winners fatigue fast or CPA climbs every time you raise budget, we should talk.",
    },
    {
      q: "Do you make the ads or only plan them?",
      a: "Both, without a camera crew. I own the research, angles and scripts, and the ads themselves are produced with AI: VSLs, song ads, short dramas and statics. With no shoot days or creator back-and-forth, a concept is testable in under five days.",
    },
    {
      q: "How do you decide what to test?",
      a: "One variable at a time: hooks first, then the value proposition, then the CTA. Each test is scored on hook rate and hold rate before any budget moves.",
    },
    {
      q: "How soon will we see something?",
      a: "The free audit comes back within 24 hours. In an engagement, the first concepts are usually in testing within the first week, with a creative audit every week after that.",
    },
    {
      q: "What does the free audit cover?",
      a: "A short teardown of your live ads: what is fatiguing, which angles are missing, and three specific tests I would run next. Yours to keep whether or not we work together.",
    },
    {
      q: "Where are you based?",
      a: "Kathmandu, Nepal (GMT+5:45). I work async with brands in other time zones and reply within a day.",
    },
  ],
};

export const contact = {
  title: { lead: "Let's find your next", accent: "winning ad." },
  lede: "Send me your ad library link. I'll come back within 24 hours with what I'd test first.",
  cta: "Request a free creative audit",
  note: "Free. No call needed. Reply within 24 hours.",
};
