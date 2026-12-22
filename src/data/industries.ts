export interface IndustryDetail {
  slug: string;
  title: string;
  label: string;
  summary: string;
  image: string;
  challenges: string[];
  solutions: string[];
  capabilities: string[];
}

export const industriesData: IndustryDetail[] = [
  {
    slug: "financial-services",
    title: "Financial Services",
    label: "Secure modernization",
    summary:
      "Modernize customer journeys, data pipelines, risk reporting, and operational systems with strong security and governance.",
    image: "/assets/Industries/Finance.webp",
    challenges: [
      "Legacy core systems and fragmented data across banking and financial operations",
      "Strict auditability, access control, and regulatory reporting expectations",
      "Demand for faster digital onboarding and reliable analytics",
    ],
    solutions: [
      "Incremental API and cloud modernization without disrupting core ledgers",
      "Governed data pipelines, SQL/Power BI reporting, and SAS banking domain support",
      "Security-first engineering with strict input validation and access controls",
    ],
    capabilities: [
      "Cloud Modernization",
      "SAS Banking Domain Analytics",
      "Application Security",
      "Enterprise Integration",
    ],
  },
  {
    slug: "healthcare",
    title: "Healthcare",
    label: "Connected care",
    summary:
      "Improve care operations, clinical data workflows, and digital experiences while respecting privacy, resilience, and regulation.",
    image: "/assets/Industries/Healthcare.webp",
    challenges: [
      "Disconnected clinical, administrative, and reporting systems",
      "High sensitivity of patient and clinical trial data requiring strict access boundaries",
      "Need for reliable uptime across operational and patient-facing portals",
    ],
    solutions: [
      "Privacy-conscious web and mobile portals with resilient backend services",
      "Clinical data engineering and SAS clinical domain analytics support",
      "Automated testing and monitoring for dependable production operations",
    ],
    capabilities: [
      "SAS Clinical Domain",
      "Data Engineering",
      "Web & Mobile Portals",
      "Security & Resilience",
    ],
  },
  {
    slug: "retail-and-commerce",
    title: "Retail & Commerce",
    label: "Customer-led platforms",
    summary:
      "Build responsive commerce, travel, inventory, and analytics capabilities around changing customer expectations.",
    image: "/assets/Industries/Retail.webp",
    challenges: [
      "Peak traffic spikes straining storefront and booking reliability",
      "Disconnected inventory, order, and customer engagement data",
      "Mobile conversion friction on slow or dated web experiences",
    ],
    solutions: [
      "High-performance web and mobile applications built for conversion and speed",
      "Cloud auto-scaling, CI/CD release automation, and real-time APIs",
      "Unified customer and operational analytics in Power BI",
    ],
    capabilities: [
      "Web & E-Commerce",
      "Mobile Applications",
      "Cloud & DevOps",
      "Customer Analytics",
    ],
  },
  {
    slug: "education",
    title: "Education",
    label: "Digital learning",
    summary:
      "Create accessible learning platforms, institutional systems, and practical technology enablement for learners and staff.",
    image: "/assets/Industries/Education.webp",
    challenges: [
      "Outdated institutional portals that fail accessibility and mobile usability standards",
      "Manual administrative workflows across admissions, scheduling, and reporting",
      "Need to keep curricula aligned with modern AI, cloud, and engineering practices",
    ],
    solutions: [
      "Accessible, WCAG-conscious learning portals and institutional web apps",
      "Cloud-hosted, scalable platforms for remote and hybrid delivery",
      "Applied corporate and academic training programs in Python, GenAI, and Cloud",
    ],
    capabilities: [
      "Accessible Web Platforms",
      "Corporate & Technical Training",
      "Cloud Infrastructure",
      "Data & Reporting",
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryDetail | undefined {
  return industriesData.find((i) => i.slug === slug);
}
