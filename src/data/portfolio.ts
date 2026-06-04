/**
 * ──────────────────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT
 * ──────────────────────────────────────────────────────────────────────────
 *  All site content lives here. To add a new work entry (e.g. an internship):
 *  1. Add a new object to the `work` array below.
 *  2. Give it a unique `slug`, a `sections` array, and an `accent` colour.
 *  3. That's it — the detail page generates automatically at /<slug>.
 */

export type SocialKind = "linkedin" | "github" | "medium" | "email";

export type Social = {
  kind: SocialKind;
  href: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  bullets?: string[];
};

export type Feature = {
  title: string;
  body: string;
};

export type CaseStudySectionImage = {
  src?: string;       // real /public path; absent = placeholder
  alt: string;
  caption?: string;
  size?: "full" | "half"; // "full" = full column width, "half" = ~50% centred
};

export type CaseStudySection = {
  heading?: string;
  body?: string;
  bullets?: string[];
  image?: CaseStudySectionImage;
  /** Two images side-by-side */
  imagePair?: [CaseStudySectionImage, CaseStudySectionImage];
  /** Key into the case-study showcase registry — replaces placeholder images. */
  showcase?: string;
};

/**
 * A named sub-section on a company detail page.
 * e.g. "DreamPlay", "Revenue Growth & Customer Experience"
 */
export type ShowcaseKind = "dreamplay" | "rushline";

export type Section = {
  heading: string;
  /** Small product/team label shown as a chip beside the heading. */
  label?: string;
  /** Date range shown below the heading. */
  period?: string;
  /** Achievement bullets — one string per bullet. */
  bullets: string[];
  /**
   * Optional custom visual showcase component for this section.
   * When set, renders the named showcase instead of a PlaceholderImage.
   */
  showcase?: ShowcaseKind;
};

export type Project = {
  slug: string;
  name: string;
  /** Short blurb shown on the home-page card. */
  cardDescription: string;
  /** Brand/accent colour used for the card logo tile. */
  accent: string;
  /** Text colour to sit on top of `accent`. */
  accentText?: string;
  /**
   * Path (under /public) to a real hero image, e.g. "/images/dream11-hero.jpg".
   * When set, replaces the placeholder gradient in the detail-page hero.
   */
  heroImage?: string;
  /**
   * When set, overrides `heroImage` specifically on the detail/case-study page
   * hero banner (e.g. a different crop or branded image vs the card thumbnail).
   */
  detailHeroImage?: string;
  /** Optional external link — when set the card/detail links out. */
  external?: string;
  /** Marks the card as not-yet-available (renders a disabled "Coming soon"). */
  comingSoon?: boolean;

  // ---- Detail-page fields ----
  period?: string;
  heroSubtitle?: string;
  overview?: string;

  /**
   * Company-style multi-section layout (work experience).
   * When present, the detail page renders named sections with bullet lists
   * instead of the alternating feature layout used for projects.
   */
  sections?: Section[];

  /**
   * Project-style alternating layout (side projects / case studies).
   * Used when `sections` is absent.
   */
  features?: Feature[];

  /**
   * Editorial/inline case-study layout — single-column narrative with
   * images embedded in the flow at varying widths.
   */
  caseStudySections?: CaseStudySection[];
};

export const profile = {
  name: "Rahul Krishnan",
  role: "Product Manager",
  emoji: "👋",
  heroLead: "obsessed with design, user experience, and growth.",
  email: "rahulkrish10@gmail.com",

  about:
    "I'm a product manager who lives at the intersection of design, data, " +
    "and storytelling. Over the last several years I've shipped products " +
    "across consumer and B2B — leading discovery, defining strategy, and " +
    "partnering closely with engineering and design to take ideas from a " +
    "rough sketch to something people genuinely love to use. I care about " +
    "the small details that make an experience feel effortless, and the " +
    "big bets that move a business forward.",

  aboutOutro: "Interested in chatting?",

  socials: [
    { kind: "linkedin", href: "https://www.linkedin.com/in/rahul-krishnan15/" },
    { kind: "github", href: "https://github.com/Rahul-Krishnan19" },
    { kind: "medium", href: "https://medium.com/@rahulkrish10" },
  ] satisfies Social[],

  experience: [
    { company: "Dream11", role: "Product Manager", period: "June 2025 — Present" },
    { company: "CoinSwitch", role: "Product Manager - 1", period: "Jun 2023 — May 2025" },
    {
      company: "Rupifi",
      role: "Growth & Strategy",
      period: "2022 — 2023",
      bullets: [
        "Built a product from scratch for the offline B2B BNPL segment of the distributor-retailer market, achieving over INR 3.75 Cr in monthly transactions with nearly 200% MoM growth within 4 months.",
        "Involved in building GTM strategies for new category markets and demographics, and managed a client with a turnover of INR 500 Cr.",
        "Drove end-to-end process definition to data analysis using Metabase and BigQuery.",
      ],
    },
    {
      company: "Climber Capital",
      role: "Investment Analyst",
      period: "2021 — 2022",
      bullets: [
        "Worked on deal flow from sourcing to due diligence to closing of investment rounds, including legal SEBI compliance, across over 15 companies with an overall equity value of over INR 20 Cr.",
        "Wrote investment thesis for portfolio companies and researched multiple sector trends.",
        "Maintained relations with VCs and angels within the syndicate and portfolio companies.",
      ],
    },
    {
      company: "100X.VC",
      role: "Analyst Trainee",
      period: "2021",
      bullets: [
        "Evaluated and invested in 10 startups and helped manage the fund's corpus of INR 45 Cr.",
        "Managed and coordinated events, pitch demos, and startup talks conducted by the firm.",
      ],
    },
  ] satisfies ExperienceItem[],
};

export const cta = {
  title: "Want to build something people love to use?",
  body:
    "I partner with founders and teams to sharpen product strategy, run " +
    "discovery, and ship the next thing. If that sounds useful, let's talk.",
  buttonLabel: "Get in touch",
  buttonHref: "/contact",
};

export const work: Project[] = [
  {
    slug: "dream11",
    name: "Dream11",
    heroImage: "/images/dream11-hero.jpg",
    cardDescription:
      "Building sports-tech products at India's largest fantasy platform — from AI-powered padel analytics to cricket prediction, and core platform growth.",
    accent: "hsl(220 70% 45%)",
    accentText: "hsl(41 30% 95%)",
    period: "June 2025 — Present",
    heroSubtitle: "Product Manager across multiple product lines.",
    overview:
      "At Dream11 I work across two newer products — DreamPlay and Rushline — " +
      "as well as the core Dream11 homepage, shipping features that drive " +
      "engagement, retention, and cross-sport participation.",
    sections: [
      {
        heading: "DreamPlay",
        label: "AI Powered Padel Video Analytics",
        showcase: "dreamplay" as const,
        period: "2025 — Present",
        bullets: [
          "Redesigned the end-to-end court booking flow by reducing friction across key drop-off points, cutting booking abandonment by ~15% and reducing unfulfillable operations requests by ~60%.",
          "Launched AI-driven match insights and a personalised coaching & improve section, lifting report engagement by 25% and weekly retention by 15%.",
          "Cut report generation TAT from 18 to 12 hours (33%) and built internal tools for automated venue onboarding and request prioritisation across 20 venues.",
        ],
      },
      {
        heading: "Rushline",
        label: "AI Cricket Prediction & Analytics",
        showcase: "rushline" as const,
        period: "2025 — Present",
        bullets: [
          "Launched AI-powered dynamic 'Insights' — contextual match stats and predictions with a near real-time data refresh overhaul — driving 50%+ engagement uplift and a 12.5% retention increase.",
          "Grew AI chatbot adoption by 35% through experiment-driven, context-aware prompts tailored to match relevance and time sensitivity.",
        ],
      },
      {
        heading: "Dream11 Homepage",
        label: "Core Platform",
        bullets: [
          "Led an A/B test of a homepage cross-sell component, achieving a 40% uplift in non-cricket sports participation for the test cohort and a 1.2% net increase in overall contest entries.",
          "Boosted funnel conversion and contest participation by 1.5% by designing and implementing contextual nudges that enhanced user familiarity with recommended matches.",
        ],
      },
    ],
  },
  {
    slug: "coinswitch",
    name: "CoinSwitch",
    heroImage: "/images/coinswitch-hero.png",
    cardDescription:
      "Led revenue growth, conversion, retention, and acquisition for India's leading crypto trading platform — shipping features that moved the needle across the full funnel.",
    accent: "hsl(38 90% 48%)",
    accentText: "hsl(0 0% 12%)",
    period: "Jun 2023 — May 2025",
    heroSubtitle: "Product Manager - 1, Revenue Growth & Customer Experience.",
    overview:
      "Two years owning the growth and trading experience at CoinSwitch — " +
      "driving revenue through conversion improvements, scaling deposits, " +
      "deepening retention with personalisation and gamification, and " +
      "acquiring high-quality users at record-low costs.",
    sections: [
      {
        heading: "Revenue Growth & Customer Experience",
        bullets: [
          "Increased total monthly limit orders placed by 51% by introducing a feature that encouraged and better enabled users to book profits and act on market opportunities.",
          "Increased Order page conversion from 53% to 57% by revamping the entire flow — focused on surfacing the right information and reducing friction at every decision point.",
          "Scaled deposit volumes by more than 200% by improving UX and streamlining the deposit process end-to-end.",
        ],
      },
      {
        heading: "User Retention",
        bullets: [
          "Grew coin asset and market page visits by ~15%, leading to a 2%+ increase in weekly trades, by building a portfolio analysis feature that helped users understand their holdings.",
          "Improved user login retention by 3% — growing the active user base by 13k — by launching a gamification feature built around consistency bias.",
        ],
      },
      {
        heading: "User Acquisition & Alternate Revenue",
        bullets: [
          "Acquired ~7.5k trading users by solutioning and integrating a campaign with Flipkart during Big Billion Days at a company-record low CAC.",
          "Helped the company gain over INR 80 Lakhs by improving the business model and increasing adoption of a crypto Fixed Returns model-based feature.",
        ],
      },
    ],
  },
  {
    slug: "rupifi",
    name: "Rupifi",
    heroImage: "/images/rupifi-hero-2.png",
    cardDescription:
      "Growth & strategy for an offline B2B BNPL platform — built a product from scratch reaching INR 3.75 Cr in monthly transactions with 200% MoM growth in 4 months.",
    accent: "hsl(16 80% 48%)",
    accentText: "hsl(0 0% 98%)",
    period: "2022 — 2023",
    heroSubtitle: "Growth & Strategy",
    overview:
      "Worked on building a product from scratch for the offline B2B BNPL segment of the distributor-retailer market, and drove GTM strategy across new categories and demographics.",
    sections: [
      {
        heading: "Growth & Strategy",
        bullets: [
          "Built a product from scratch for the offline B2B BNPL segment of the distributor-retailer market, achieving over INR 3.75 Cr in monthly transactions with nearly 200% MoM growth within 4 months.",
          "Involved in building GTM strategies for new category markets and demographics, and managed a client with a turnover of INR 500 Cr.",
          "Drove end-to-end process definition to data analysis using Metabase and BigQuery.",
        ],
      },
    ],
  },
  {
    slug: "climber-capital",
    name: "Climber Capital",
    heroImage: "/images/climber-capital-logo.png",
    cardDescription:
      "Investment analyst covering deal flow from sourcing to close — worked across 15+ companies with an overall equity value of over INR 20 Cr.",
    accent: "hsl(210 60% 35%)",
    accentText: "hsl(0 0% 98%)",
    period: "2021 — 2022",
    heroSubtitle: "Investment Analyst",
    overview:
      "Worked on deal flow from sourcing to due diligence to closing, wrote investment thesis for portfolio companies, and maintained VC and angel relations within the syndicate.",
    sections: [
      {
        heading: "Investment Analyst",
        bullets: [
          "Worked on deal flow from sourcing to due diligence to closing of investment rounds, including legal SEBI compliance, across over 15 companies with an overall equity value of over INR 20 Cr.",
          "Wrote investment thesis for portfolio companies and researched multiple sector trends.",
          "Maintained relations with VCs and angels within the syndicate and portfolio companies.",
        ],
      },
    ],
  },
  {
    slug: "100x-vc",
    name: "100X.VC",
    heroImage: "/images/100x-vc-logo.png",
    cardDescription:
      "Analyst trainee — evaluated and invested in 10 startups and helped manage the fund's corpus of INR 45 Cr.",
    accent: "hsl(262 55% 40%)",
    accentText: "hsl(0 0% 98%)",
    period: "2021",
    heroSubtitle: "Analyst Trainee",
    overview:
      "Evaluated startups for investment, helped manage the fund corpus, and coordinated events, pitch demos, and startup talks.",
    sections: [
      {
        heading: "Analyst Trainee",
        bullets: [
          "Evaluated and invested in 10 startups and helped manage the fund's corpus of INR 45 Cr.",
          "Managed and coordinated events, pitch demos, and startup talks conducted by the firm.",
        ],
      },
    ],
  },
];

export const sideProjects: Project[] = [
  {
    slug: "ai-expense-tracker",
    name: "AI Expense Tracker",
    cardDescription:
      "A privacy-first personal finance tool that auto-captures transactions via email parsing and provides AI-driven spending insights — all stored locally on device.",
    accent: "hsl(150 35% 32%)",
    accentText: "hsl(41 30% 95%)",
    heroSubtitle: "Your finances, understood — without giving up your data.",
    overview:
      "Most expense trackers either require you to connect bank accounts or " +
      "manually enter every transaction. This tool parses your email receipts " +
      "automatically, categorises them with AI, and keeps everything on-device " +
      "so nothing leaves your phone.",
    features: [
      {
        title: "Auto-capture via email parsing",
        body:
          "Transaction emails are parsed locally — no cloud sync, no shared " +
          "credentials. The app reads the receipt and logs the expense in seconds.",
      },
      {
        title: "AI categorisation & insights",
        body:
          "A spending dashboard groups your transactions intelligently and " +
          "surfaces patterns you'd otherwise miss, like recurring charges or " +
          "category drift month-over-month.",
      },
    ],
  },
  {
    slug: "tournament-webpage",
    name: "Tournament Webpage",
    cardDescription:
      "A user-facing tournament web app for Dream Play showing live schedules, fixtures, match results, leaderboards, and player standings.",
    accent: "hsl(220 65% 42%)",
    accentText: "hsl(41 30% 95%)",
    heroSubtitle: "Live tournament info, built for players and fans.",
    overview:
      "Players and spectators needed a single place to follow Dream Play " +
      "tournaments in real time. This web app surfaces everything — fixtures, " +
      "results, leaderboards, standings — linked directly from in-app banners " +
      "for each tournament.",
    features: [
      {
        title: "Live schedules & results",
        body:
          "Fixtures update in real time as matches complete, so the page " +
          "is always the source of truth during a tournament day.",
      },
      {
        title: "Leaderboards & player standings",
        body:
          "A ranked leaderboard updates after every match, giving players " +
          "instant feedback on where they stand in the draw.",
      },
    ],
  },
  {
    slug: "tournament-admin",
    name: "Tournament Admin Panel",
    cardDescription:
      "A two-way prototype: an organiser panel for creating and managing tournaments end-to-end, with real-time sync to the Dream Play app for player visibility.",
    accent: "hsl(10 65% 42%)",
    accentText: "hsl(41 30% 95%)",
    heroSubtitle: "Run a tournament from registration to final result.",
    overview:
      "Organising a padel tournament involves a lot of moving parts — " +
      "registrations, draw generation, live scoring, standings. This admin " +
      "panel brings it all into one flow and syncs changes to the player-facing " +
      "app in real time.",
    features: [
      {
        title: "End-to-end tournament management",
        body:
          "Organisers can handle registration, scheduling, and scoring from " +
          "a single interface — no spreadsheets, no back-channel messages.",
      },
      {
        title: "Real-time sync to Dream Play",
        body:
          "Every change in the admin panel pushes instantly to the player-facing " +
          "Dream Play app, so participants always have the latest information.",
      },
    ],
  },
];

export const caseStudies: Project[] = [
  {
    slug: "fmcg-gtm-logistics",
    name: "GTM Logistics Strategy — FMCG Frozen Foods",
    cardDescription:
      "A go-to-market and supply-chain logistics strategy for a frozen foods brand entering a new market — spanning distribution network design, a cross-market comparison, and competitive pricing analysis.",
    accent: "hsl(200 55% 38%)",
    accentText: "hsl(41 30% 95%)",
    heroImage: "/images/FMCG Homepage image.webp",
    period: "Consulting Project",
    heroSubtitle: "Logistics strategy, market comparison, and competitive pricing for a refrigerated foods brand.",
    overview:
      "This engagement covered the end-to-end go-to-market logistics strategy for an FMCG frozen foods company. The work spanned distribution network design — including a milk route framework — a structured comparison of the Indian and UAE refrigerated foods markets, and a competitor pricing analysis to inform positioning.",
    caseStudySections: [
      {
        heading: "Distribution & Supply-Chain Network",
        body: "Designed a milk route–based distribution model and supply-chain logistics network strategy to support the brand's market entry. The focus was on ensuring cold-chain integrity across last-mile delivery while keeping operational costs viable for a challenger brand.",
        image: { alt: "Distribution network diagram", size: "full" },
        showcase: "fmcg-distribution",
      },
      {
        heading: "India vs UAE: Market Comparison",
        body: "Conducted a structured comparison of the Indian and UAE refrigerated foods markets — examining consumer behaviour, retail infrastructure, cold-chain maturity, and regulatory environment. The analysis identified which entry vector offered the lowest friction and the highest near-term upside.",
        imagePair: [
          { alt: "India market overview", size: "half" },
          { alt: "UAE market overview", size: "half" },
        ],
        showcase: "fmcg-market-comparison",
      },
      {
        heading: "Competitive Pricing Analysis",
        body: "Mapped the competitive pricing landscape across existing product variations in the target market. The analysis surfaced price bands, positioning gaps, and willingness-to-pay signals that directly informed the brand's launch pricing and promotional structure.",
        image: { alt: "Competitor pricing landscape", size: "full" },
        showcase: "fmcg-pricing",
      },
    ],
  },
  {
    slug: "ai-fitness-gtm",
    name: "GTM & Feature Strategy — AI Fitness App",
    cardDescription:
      "Product and go-to-market strategy for an AI-powered fitness app — from need-gap analysis and market sizing to shaping the core AI feature that helped raise $330K in pre-seed funding.",
    accent: "hsl(340 55% 38%)",
    accentText: "hsl(41 30% 95%)",
    heroImage: "/images/AI fitness app image Homepage.png",
    detailHeroImage: "/images/Burncal final.png",
    period: "Consulting Project",
    heroSubtitle: "From need-gap analysis to $330K pre-seed raise and a 2K-user beta launch.",
    overview:
      "This engagement shaped the full product and go-to-market strategy for an early-stage AI fitness startup. Starting from a blank slate, the work covered customer need-gap analysis, target group identification, market sizing, and internal capability mapping — all feeding into a product and GTM strategy anchored around an AI squat-posture correction feature. The result: a focused beta launch to 2K users and a $330,000 pre-seed round.",
    caseStudySections: [
      {
        heading: "Need-Gap Analysis & Market Sizing",
        body: "Ran a structured customer need-gap analysis to identify underserved pain points in the fitness space. Defined target user groups, sized the addressable market, and mapped internal factors — team strengths, technical differentiation, and resource constraints — to surface the highest-leverage opportunity.",
        image: { alt: "Need-gap and market sizing framework", size: "full" },
        showcase: "fitness-need-gap",
      },
      {
        heading: "AI Squat Posture Feature & Product Strategy",
        body: "The core insight: most home fitness users lack real-time feedback on form, which is the primary cause of injury and plateau. The strategy centred the entire product around an AI-powered squat posturing feature — giving users instant, personalised form corrections through the camera. This became the hero differentiator that defined both the product roadmap and the GTM narrative.",
        image: { alt: "AI squat posture feature concept", size: "half" },
        showcase: "fitness-ai-feature",
      },
      {
        heading: "GTM Strategy & Launch Outcomes",
        bullets: [
          "Shaped a GTM strategy focused on fitness communities, influencer seeding, and a referral loop built into the onboarding experience.",
          "Beta launched to 2,000 users through targeted community activation and early-access campaigns.",
          "The product and GTM narrative supported a $330,000 pre-seed fundraise, with investors citing the AI differentiation and early traction as key signals.",
        ],
        image: { alt: "Launch results and metrics", size: "full" },
        showcase: "fitness-gtm-outcomes",
      },
    ],
  },
];

export const allProjects: Project[] = [...work, ...sideProjects, ...caseStudies];

export function getProject(slug: string): Project | undefined {
  return allProjects.find((p) => p.slug === slug);
}

export function detailSlugs(): string[] {
  return allProjects
    .filter((p) => !p.external && !p.comingSoon)
    .map((p) => p.slug);
}
