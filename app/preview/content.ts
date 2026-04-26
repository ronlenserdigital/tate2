/**
 * Shared content module for all /preview/[variant] pages.
 *
 * The point of the preview exercise is to isolate VISUAL / STRUCTURAL
 * differences between design directions. Copy is identical across all
 * three variants so we're comparing design, not messaging.
 *
 * If you edit copy here, it updates every variant simultaneously.
 */

export const brand = {
  name: "Revive",
  tagline: "Reactivation Engine for Trades",
  established: "Est. MMXXVI",
  location: "Brooklyn, NY",
} as const;

export const hero = {
  eyebrow: "For plumbers, HVAC techs, electricians, and roofers",
  headline: "Bring old customers back. While you're on the job.",
  sub:
    "Hand us your old customer list. We text each one a personal message in your voice, " +
    "handle their replies, and text you the second someone's ready to book.",
  primaryCta: { label: "Start reactivating", href: "/sign-up" },
  secondaryCta: { label: "See how it works", href: "#how" },
  trustLine:
    "10DLC registered. STOP / HELP handled. First 20 messages of every campaign require your approval.",
} as const;

export const howItWorks = {
  title: "Four steps. Twenty minutes of your time. Ever.",
  kicker: "HOW IT WORKS",
  steps: [
    {
      n: "01",
      title: "Upload your list",
      body:
        "CSV, Jobber export, ServiceTitan export, QuickBooks — we take whatever shape " +
        "your customer data is in and clean it up. Unlimited contacts.",
    },
    {
      n: "02",
      title: "Build your voice",
      body:
        "A 10-minute call where you tell us how you talk to customers. We write three " +
        "sample messages in your voice. You approve the tone before anything goes out.",
    },
    {
      n: "03",
      title: "Approve the first twenty",
      body:
        "We draft every message. You approve the first twenty of every campaign before " +
        "they send. After that you can auto-approve or keep reviewing.",
    },
    {
      n: "04",
      title: "We text you when they're ready",
      body:
        "Our AI handles the back-and-forth — answering questions, picking a time, " +
        "qualifying. The moment someone says 'book it,' you get a text with the details.",
    },
  ],
} as const;

export const numbers = {
  kicker: "THE NUMBERS",
  title: "What a reactivation campaign actually looks like.",
  stats: [
    { value: "1,200", label: "Contacts in a typical list" },
    { value: "34%", label: "Reply rate on a personal first message" },
    { value: "11%", label: "Of replies book a job" },
    { value: "~45", label: "Booked jobs per 1,200-contact campaign" },
  ],
  footnote:
    "Numbers from the first 12 campaigns we ran with Brooklyn-based plumbing and HVAC shops. " +
    "Your list is different. We'll give you an honest read before you pay.",
} as const;

export const builtFor = {
  kicker: "WHO THIS IS FOR",
  title: "If you've got a list sitting in a drawer, this is for you.",
  items: [
    {
      title: "Plumbers",
      body:
        "Water heaters, drain jobs, slab leaks — your old customers need you again " +
        "every 2–7 years, and most of them forgot your name.",
    },
    {
      title: "HVAC techs",
      body:
        "Seasonal tune-ups, system replacements, indoor air quality. The customer " +
        "who bought a system from you in 2019 is 85% likely to replace in the next 18 months.",
    },
    {
      title: "Electricians",
      body:
        "Panel upgrades, EV chargers, whole-home surge. Your past customers trust " +
        "you — they just need to remember you exist.",
    },
    {
      title: "Roofers",
      body:
        "Storms, insurance claims, referrals. The house you re-roofed in 2018 knows " +
        "three neighbors who need you right now.",
    },
  ],
} as const;

export const pricing = {
  kicker: "PRICING",
  title: "One setup fee. One monthly fee. No per-message pricing.",
  setup: {
    price: "$497",
    unit: "one-time setup",
    bullets: [
      "List cleanup and 10DLC registration",
      "Voice profile call and three sample drafts",
      "Technical setup for your shop's phone number",
    ],
  },
  monthly: {
    price: "$197",
    unit: "per month",
    bullets: [
      "Unlimited contacts in your list",
      "200 outbound messages per campaign",
      "AI reply handling with live handoff",
      "Compliance handled (10DLC, STOP, HELP, quiet hours)",
      "You cancel any time, no contract",
    ],
  },
  note:
    "One campaign per month at this tier. If you need more volume — say you've got " +
    "a 5,000-contact list and want to hit it in 30 days — we'll build a custom plan.",
} as const;

export const objections = {
  kicker: "WHAT YOU'RE PROBABLY WONDERING",
  items: [
    {
      q: "Is this just mass texting? Because that's spammy and illegal.",
      a:
        "No. Every message is personal, references specific work we did for that customer, " +
        "and is sent from a compliance-registered number. We handle opt-outs automatically.",
    },
    {
      q: "What if the AI says something stupid?",
      a:
        "You approve the first twenty messages of every campaign. You see every AI-drafted " +
        "reply before it goes out — until you tell us to stop reviewing. If the AI isn't " +
        "sure, it pauses the thread and asks you.",
    },
    {
      q: "What if my customers think it's weird I'm texting them?",
      a:
        "They don't. We've tested it. People who used you once in 2021 and had a good " +
        "experience are delighted to hear from you. The reply rate is 34%. That's " +
        "friends-and-family territory, not marketing territory.",
    },
    {
      q: "How fast does this pay back?",
      a:
        "Average ticket on a reactivation job is $680 for our plumbing shops, $1,400 " +
        "for HVAC, $900 for electrical. One booked job in your first campaign covers " +
        "setup. Four covers the year.",
    },
  ],
} as const;

export const finalCta = {
  headline: "Your list is already worth money. Let's go get it.",
  sub:
    "Book a 15-minute walkthrough. We'll look at your list together, tell you honestly " +
    "what it's worth, and you decide whether it's a fit.",
  primary: { label: "Start reactivating", href: "/sign-up" },
  secondary: { label: "Book the walkthrough", href: "/sign-up?mode=call" },
} as const;

export const footer = {
  columns: [
    {
      title: "Product",
      links: [
        { label: "How it works", href: "#how" },
        { label: "Pricing", href: "#pricing" },
        { label: "Compliance", href: "#compliance" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "#about" },
        { label: "Contact", href: "mailto:hello@revive.text" },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Terms", href: "/terms" },
        { label: "Privacy", href: "/privacy" },
        { label: "10DLC disclosure", href: "/10dlc" },
      ],
    },
  ],
  bottom: "© MMXXVI Revive · Brooklyn, NY · A Ron Lenser Digital service",
} as const;
