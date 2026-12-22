export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  sector: string;
  liveUrl?: string;
  statusNote: string;
  summary: string;
  heroImage: string;
  imageType: "Delivered product visual" | "Conceptual architecture illustration";
  servicesProvided: string[];
  challenge: string;
  scope: string[];
  solution: string;
  architecture: string[];
  technologies: string[];
  outcomes: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "anb-group-travel",
    title: "ANB Group Travel",
    client: "ANB Invest Group LLP",
    sector: "Travel & Aviation Booking",
    liveUrl: "https://anbgrouptravel.com/",
    statusNote: "Live production platform — Android and web application development.",
    summary:
      "International flight booking web platform and Android application for ANB Invest Group LLP, featuring multi-language localization, multi-currency pricing, and real-time itinerary search.",
    heroImage: "/assets/portfolio/anb-group-travel.png",
    imageType: "Delivered product visual",
    servicesProvided: [
      "Android Application Development",
      "Web Application Development",
      "Multi-Currency & Localization Engineering",
      "API & Booking Workflow Integration",
    ],
    challenge:
      "Operating an international flight booking platform out of Almaty serving global travelers requires fast route search, multi-currency fare display, localized interfaces across seven languages, and dedicated workflows for both travelers and agents.",
    scope: [
      "Design and engineering of the ANB Group Travel web booking platform",
      "Native Android application development for mobile traveler access",
      "Flight search (one-way & round-trip), cabin class, and passenger management",
      "Multi-language (EN, KK, RU, KO, TR, AR, ES) and multi-currency (USD, KZT, EUR, GBP) support",
    ],
    solution:
      "RV IT Consulting delivered a coordinated web and Android platform with an intuitive flight search engine, My Trips management, Agent Login portal, and international hub discovery.",
    architecture: [
      "Responsive web frontend supporting 7 languages (including RTL Arabic) and 4 currencies",
      "Dedicated Android client synchronized with core booking and trip management APIs",
      "Role-aware portals separating retail traveler checkout from agent operations",
    ],
    technologies: ["Android", "Web Development", "TypeScript", "REST APIs", "i18n Localization"],
    outcomes: [
      "Launched live international flight booking platform at anbgrouptravel.com",
      "Delivered unified web and Android experience for travelers and travel agents",
    ],
  },
  {
    slug: "sahana-tripways",
    title: "Sahana Tripways",
    client: "Sahana Tripways",
    sector: "Mobility & Chauffeur Car Rentals",
    liveUrl: "https://sahana-travels.vercel.app/",
    statusNote: "Live production platform — web application and booking workflow.",
    summary:
      "Chauffeur-driven car rental and taxi booking web platform featuring structured trip-format selection, fleet showcase, and instant dispatch enquiry workflows.",
    heroImage: "/assets/portfolio/sahana-tripways.png",
    imageType: "Delivered product visual",
    servicesProvided: [
      "Web Application Development",
      "Booking & Dispatch UX Design",
      "Mobile-First Responsive Engineering",
    ],
    challenge:
      "Customers booking local rides, airport transfers, corporate travel, or outstation family trips need a clear trip-format selector, transparent vehicle options, and immediate dispatch confirmation from mobile and desktop devices.",
    scope: [
      "Responsive web platform architecture and UI implementation",
      "Multi-format trip booking flow (Local, Outstation, One-Way, Round Trip, Airport, Corporate)",
      "Fleet showcase covering hatchbacks, sedans, MPVs, and group coaches",
      "Direct dispatch desk and WhatsApp customer contact integration",
    ],
    solution:
      "We engineered a fast, conversion-focused web platform with an interactive trip-format booking widget right above the fold, clear fleet categorization, and frictionless dispatch channels.",
    architecture: [
      "Modern responsive web frontend optimized for mobile booking speed",
      "Structured trip-format form validation for pickup/drop-off, dates, and passenger counts",
      "Direct dispatch telephone and WhatsApp integration for rapid operator response",
    ],
    technologies: ["Next.js", "React", "Responsive UI", "Technical SEO"],
    outcomes: [
      "Launched live car rental and chauffeur booking platform at sahana-travels.vercel.app",
      "Streamlined customer trip enquiries across local, airport, corporate, and outstation formats",
    ],
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
