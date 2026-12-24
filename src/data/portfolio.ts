import { buildAnbPartnerUrl } from "@/lib/anb-partner";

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
    liveUrl: buildAnbPartnerUrl("portfolio_case_study", { campaign: "anb_portfolio" }),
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
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return caseStudies.find((c) => c.slug === slug);
}
