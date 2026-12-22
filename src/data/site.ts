export interface NavSubItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavGroup {
  id: string;
  label: string;
  href: string;
  intent: string;
  columns: {
    heading: string;
    items: NavSubItem[];
  }[];
  featured?: {
    eyebrow: string;
    title: string;
    summary: string;
    href: string;
    cta: string;
  };
}

export const megaNavigation: NavGroup[] = [
  {
    id: "services",
    label: "Services",
    href: "/services",
    intent: "For technology consulting & engineering clients",
    columns: [
      {
        heading: "Engineering & Platforms",
        items: [
          {
            label: "Software Engineering",
            href: "/services/software-engineering",
            description: "Java, Python, .NET, and API-first enterprise systems",
          },
          {
            label: "Web Development",
            href: "/services/web-development",
            description: "Accessible, high-performance web applications",
          },
          {
            label: "Mobile Application Development",
            href: "/services/mobile-application-development",
            description: "Native iOS, Android, and cross-platform apps",
          },
          {
            label: "Enterprise Applications",
            href: "/services/enterprise-applications",
            description: "ServiceNow, Workday, SAS, and workflow integration",
          },
        ],
      },
      {
        heading: "Cloud, Data & Resilience",
        items: [
          {
            label: "Cloud Engineering",
            href: "/services/cloud-engineering",
            description: "AWS, Azure, and GCP architecture and migration",
          },
          {
            label: "DevOps & Automation",
            href: "/services/devops-and-automation",
            description: "CI/CD pipelines, IaC, and release reliability",
          },
          {
            label: "Data Engineering & Analytics",
            href: "/services/data-engineering-and-analytics",
            description: "Data pipelines, SQL, Power BI, and reporting",
          },
          {
            label: "Generative AI & Automation",
            href: "/services/generative-ai-and-automation",
            description: "Applied LLM workflows, RAG, and agentic systems",
          },
          {
            label: "Security & Resilience",
            href: "/services/security-and-resilience",
            description: "Application security, access controls, and continuity",
          },
        ],
      },
    ],
    featured: {
      eyebrow: "Delivery & Support",
      title: "Project Support & Dedicated Teams",
      summary:
        "Flexible technical support, 4-hour and 8-hour coverage, and dedicated engineering squads aligned to your roadmap.",
      href: "/project-support",
      cta: "Compare support models",
    },
  },
  {
    id: "work",
    label: "Work & Industries",
    href: "/portfolio",
    intent: "Case studies, sector expertise, and technical insights",
    columns: [
      {
        heading: "Portfolio & Case Studies",
        items: [
          {
            label: "All Case Studies",
            href: "/portfolio",
            description: "Delivered web, mobile, and digital platform engagements",
          },
          {
            label: "ANB Group Travel",
            href: "/portfolio/anb-group-travel",
            description: "Android and web platform for ANB Invest Group LLP",
          },
          {
            label: "Sahana Tripways",
            href: "/portfolio/sahana-tripways",
            description: "Digital booking and operations platform",
          },
        ],
      },
      {
        heading: "Industries",
        items: [
          { label: "Industries Overview", href: "/industries" },
          { label: "Financial Services", href: "/industries/financial-services" },
          { label: "Healthcare", href: "/industries/healthcare" },
          { label: "Retail & Commerce", href: "/industries/retail-and-commerce" },
          { label: "Education", href: "/industries/education" },
        ],
      },
    ],
    featured: {
      eyebrow: "Engineering Perspectives",
      title: "Technical Insights & Articles",
      summary:
        "Practical notes on cloud modernization, AI adoption, and enterprise software delivery.",
      href: "/insights",
      cta: "Read insights",
    },
  },
  {
    id: "talent",
    label: "Talent & Support",
    href: "/staffing",
    intent: "For employers hiring talent and candidates seeking roles",
    columns: [
      {
        heading: "For Employers",
        items: [
          {
            label: "IT Staffing & Recruitment",
            href: "/staffing",
            description: "Technical hiring across North America, Europe, and India",
          },
          {
            label: "Dedicated Engineering Teams",
            href: "/dedicated-teams",
            description: "Integrated cross-functional delivery squads",
          },
          {
            label: "Project Support Models",
            href: "/project-support",
            description: "Technical, contract, 4-hour, and 8-hour coverage",
          },
          {
            label: "Business Marketing",
            href: "/marketing",
            description: "Service positioning and market outreach support",
          },
        ],
      },
      {
        heading: "For Candidates & Professionals",
        items: [
          {
            label: "Open Roles & Careers",
            href: "/careers",
            description: "Search active vacancies or join our talent network",
          },
          {
            label: "Submit Application",
            href: "/careers/apply",
            description: "Apply directly with your resume",
          },
          {
            label: "Professional Profile Services",
            href: "/profile-services",
            description: "Resume positioning and technical profile readiness",
          },
        ],
      },
    ],
  },
  {
    id: "learning",
    label: "Training",
    href: "/corporate-trainings",
    intent: "For corporate teams and individual learners",
    columns: [
      {
        heading: "Corporate Learning",
        items: [
          {
            label: "Corporate Training Overview",
            href: "/corporate-trainings",
            description: "Role-based academies and team workshops",
          },
          {
            label: "Python, GenAI & Agentic AI",
            href: "/generative-ai-training",
            description: "18-week hands-on curriculum with LangGraph & MCP",
          },
          {
            label: "Cloud & DevOps Enablement",
            href: "/corporate-trainings/cloud-and-devops-enablement",
          },
          {
            label: "Data Science & Power BI",
            href: "/corporate-trainings/data-science-and-analytics",
          },
          {
            label: "Full Stack Engineering",
            href: "/corporate-trainings/full-stack-engineering",
          },
        ],
      },
    ],
  },
  {
    id: "company",
    label: "Company",
    href: "/about",
    intent: "About RV IT Consulting, leadership, and contact",
    columns: [
      {
        heading: "Organization",
        items: [
          { label: "About RV IT Consulting", href: "/about" },
          { label: "Leadership & Governance", href: "/leadership" },
          { label: "Insights & Articles", href: "/insights" },
          { label: "Contact Us", href: "/contact" },
        ],
      },
    ],
  },
];

export const engagementModels = [
  {
    title: "Advisory & Architecture",
    scope: "Fixed-scope or sprint-based",
    description:
      "Senior technical discovery, architecture reviews, modernization roadmaps, and risk assessments before major engineering investment.",
    fit: "New initiatives, platform migrations, or independent technical audits.",
  },
  {
    title: "Dedicated Engineering Teams",
    scope: "Monthly retainer",
    description:
      "Cross-functional engineers, QA, and cloud specialists integrated directly into your sprint cadence, tooling, and governance.",
    fit: "Multi-quarter product roadmaps and continuous platform delivery.",
  },
  {
    title: "Project Support Coverage",
    scope: "4-hour or 8-hour daily",
    description:
      "Structured technical, contract, part-time, or full-time support to resolve delivery blockers and maintain production stability.",
    fit: "Teams needing dependable specialist capacity without long hiring cycles.",
  },
  {
    title: "IT Staffing & Recruitment",
    scope: "Contract or permanent",
    description:
      "Targeted sourcing and technical vetting across software, data, cloud, DevOps, and enterprise platform roles.",
    fit: "Organizations scaling internal engineering and operations teams.",
  },
] as const;

export const deliveryMethodology = [
  {
    step: "01",
    title: "Discovery & Alignment",
    detail:
      "We map business objectives, system constraints, compliance requirements, and existing team capabilities before proposing architecture.",
  },
  {
    step: "02",
    title: "Architecture & Planning",
    detail:
      "Clear technical specifications, milestone definitions, security baselines, and release cadence agreed with your stakeholders.",
  },
  {
    step: "03",
    title: "Iterative Engineering",
    detail:
      "Short delivery increments with automated testing, peer code reviews, infrastructure-as-code, and transparent progress tracking.",
  },
  {
    step: "04",
    title: "Handover & Continuity",
    detail:
      "Complete documentation, runbooks, team enablement, and optional ongoing project support so your organization retains control.",
  },
] as const;

export const globalRegions = [
  { region: "North America", markets: "United States (New York, Los Angeles, San Jose, Chicago, Houston), Canada, Mexico" },
  { region: "Europe", markets: "United Kingdom, France, Germany, Denmark, Netherlands, Portugal, Austria, Luxembourg, Finland" },
  { region: "India", markets: "Bangalore, Mumbai, Chennai, Pune" },
  { region: "Middle East", markets: "UAE, Saudi Arabia, Qatar, Kuwait, Bahrain, Turkey, Egypt" },
  { region: "Asia Pacific & Africa", markets: "Singapore, Hong Kong, Nigeria, Ghana, South Africa" },
] as const;
