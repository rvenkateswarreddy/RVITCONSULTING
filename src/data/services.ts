export interface ServiceDetail {
  slug: string;
  title: string;
  category: "Engineering" | "Cloud & Data" | "Enterprise & Security";
  tagline: string;
  summary: string;
  heroImage: string;
  challenges: string[];
  capabilities: {
    title: string;
    description: string;
  }[];
  technologies: string[];
  outcomes: string[];
  enquiryServiceValue: string;
}

export const servicesData: ServiceDetail[] = [
  {
    slug: "software-engineering",
    title: "Software Engineering",
    category: "Engineering",
    tagline: "Resilient, maintainable enterprise software built for long-term operations.",
    summary:
      "We architect, build, and modernize core business systems, APIs, and distributed backend services using proven engineering standards.",
    heroImage: "/assets/media/services-developers.jpg",
    challenges: [
      "Legacy monoliths slowing down feature delivery and increasing maintenance cost",
      "Fragile point-to-point integrations across internal and partner systems",
      "Inconsistent test coverage and deployment risk during critical releases",
    ],
    capabilities: [
      {
        title: "Enterprise Backend & APIs",
        description: "Java, Spring Boot, Python, Node.js, and .NET services designed with clear domain boundaries and contract testing.",
      },
      {
        title: "Application Modernization",
        description: "Incremental refactoring of legacy workloads into modular services without disrupting active business operations.",
      },
      {
        title: "Quality & Test Automation",
        description: "Automated unit, integration, and regression suites embedded directly into CI/CD pipelines.",
      },
    ],
    technologies: ["Java", "Spring Boot", "Python", "Node.js", ".NET", "PostgreSQL", "REST & GraphQL", "Docker"],
    outcomes: [
      "Predictable release cycles with automated regression verification",
      "Clean, documented codebases that internal teams can own and extend",
      "Reduced operational incidents through structured observability",
    ],
    enquiryServiceValue: "Software engineering",
  },
  {
    slug: "web-development",
    title: "Web Development",
    category: "Engineering",
    tagline: "Accessible, fast, conversion-focused web platforms for B2B and customer workflows.",
    summary:
      "From enterprise corporate portals to custom web applications and e-commerce platforms, we engineer responsive web experiences built for performance and maintainability.",
    heroImage: "/assets/media/home-delivery-team.jpg",
    challenges: [
      "Slow, bloated frontends hurting user engagement and search visibility",
      "Fragmented UI patterns across multiple customer-facing portals",
      "Accessibility gaps creating compliance and usability barriers",
    ],
    capabilities: [
      {
        title: "Modern Web Applications",
        description: "Server-rendered and hybrid applications built with Next.js, React, Angular, and TypeScript.",
      },
      {
        title: "Design Systems & Accessibility",
        description: "WCAG-aligned component libraries with consistent tokens, keyboard navigation, and responsive layouts.",
      },
      {
        title: "Performance & Technical SEO",
        description: "Core Web Vitals optimization, semantic markup, structured data, and clean caching strategies.",
      },
    ],
    technologies: ["Next.js", "React", "TypeScript", "Angular", "Tailwind CSS", "Node.js", "REST APIs"],
    outcomes: [
      "Faster page loads and improved Core Web Vitals",
      "Consistent brand and UX across desktop and mobile viewports",
      "Accessible, search-ready architecture",
    ],
    enquiryServiceValue: "Web development",
  },
  {
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    category: "Engineering",
    tagline: "Dependable iOS, Android, and cross-platform mobile experiences.",
    summary:
      "We design and engineer mobile applications for customer engagement, travel operations, field teams, and enterprise workflows.",
    heroImage: "/assets/media/about-consultants.jpg",
    challenges: [
      "Maintaining feature parity and reliability across iOS and Android devices",
      "Offline resilience and secure API synchronization on variable networks",
      "App store compliance, release automation, and crash diagnostics",
    ],
    capabilities: [
      {
        title: "Native & Cross-Platform Delivery",
        description: "iOS (Swift), Android (Kotlin/Java), React Native, and Flutter engineering tailored to performance and budget.",
      },
      {
        title: "Backend & API Integration",
        description: "Secure authentication, push notifications, real-time booking/status sync, and telemetry.",
      },
      {
        title: "Release & Store Operations",
        description: "Automated build pipelines, beta distribution, and structured crash monitoring.",
      },
    ],
    technologies: ["Android", "iOS", "React Native", "Flutter", "Kotlin", "Swift", "Firebase", "REST APIs"],
    outcomes: [
      "Responsive mobile workflows aligned with backend business systems",
      "Streamlined app store release management",
      "Consistent UX across screen sizes and OS versions",
    ],
    enquiryServiceValue: "Mobile app development",
  },
  {
    slug: "cloud-engineering",
    title: "Cloud Engineering",
    category: "Cloud & Data",
    tagline: "Scalable, cost-governed cloud foundations across AWS, Azure, and GCP.",
    summary:
      "We help organizations design, migrate, and operate cloud infrastructure with strong security baselines, observability, and cost visibility.",
    heroImage: "/assets/media/technical-support-unbranded.webp",
    challenges: [
      "Unpredictable cloud spend and over-provisioned environments",
      "Manual environment provisioning causing drift between staging and production",
      "Complex lift-and-shift workloads lacking cloud-native resilience",
    ],
    capabilities: [
      {
        title: "Cloud Architecture & Migration",
        description: "Workload assessment, landing zone setup, and phased migration to AWS, Microsoft Azure, or Google Cloud.",
      },
      {
        title: "Containerization & Orchestration",
        description: "Docker, Kubernetes, and managed serverless architectures designed for high availability.",
      },
      {
        title: "FinOps & Reliability",
        description: "Resource right-sizing, backup policies, multi-zone resilience, and centralized logging.",
      },
    ],
    technologies: ["AWS", "Microsoft Azure", "Google Cloud", "Kubernetes", "Docker", "Terraform", "CloudWatch"],
    outcomes: [
      "Repeatable, version-controlled cloud environments",
      "Improved uptime and disaster recovery readiness",
      "Clearer infrastructure cost governance",
    ],
    enquiryServiceValue: "Cloud modernization",
  },
  {
    slug: "devops-and-automation",
    title: "DevOps & Automation",
    category: "Cloud & Data",
    tagline: "Faster, safer software delivery through automated pipelines and infrastructure as code.",
    summary:
      "We eliminate manual deployment bottlenecks by implementing standardized CI/CD workflows, automated security gates, and proactive monitoring.",
    heroImage: "/assets/media/project-operations-real.jpg",
    challenges: [
      "Error-prone manual deployments requiring weekend maintenance windows",
      "Lack of visibility into build health, environment drift, and incident root causes",
      "Slow feedback loops between development and QA teams",
    ],
    capabilities: [
      {
        title: "CI/CD Pipeline Engineering",
        description: "Automated build, test, and zero-downtime deployment pipelines using Azure DevOps, GitHub Actions, and GitLab.",
      },
      {
        title: "Infrastructure as Code",
        description: "Declarative provisioning with Terraform and Ansible for consistent dev, staging, and production parity.",
      },
      {
        title: "Observability & SRE Practices",
        description: "Actionable alerting, log aggregation, and runbooks for faster incident resolution.",
      },
    ],
    technologies: ["Azure DevOps", "GitHub Actions", "Terraform", "Docker", "Kubernetes", "Linux", "Prometheus"],
    outcomes: [
      "Shorter lead time from commit to production",
      "Reduced deployment failures and rollback friction",
      "Audit-ready change history across environments",
    ],
    enquiryServiceValue: "DevOps support",
  },
  {
    slug: "data-engineering-and-analytics",
    title: "Data Engineering & Analytics",
    category: "Cloud & Data",
    tagline: "Reliable data pipelines and executive analytics for confident decision-making.",
    summary:
      "We transform fragmented operational data into governed, query-ready pipelines, interactive Power BI dashboards, and domain analytics.",
    heroImage: "/assets/media/about-workshop.jpg",
    challenges: [
      "Siloed spreadsheets and inconsistent KPI definitions across departments",
      "Slow, fragile ETL scripts breaking overnight reporting",
      "Limited self-service analytics for business and clinical/banking stakeholders",
    ],
    capabilities: [
      {
        title: "Data Pipelines & Warehousing",
        description: "Automated ingestion, transformation, and data quality validation using Python, SQL, and cloud data platforms.",
      },
      {
        title: "BI & Executive Reporting",
        description: "Role-based Power BI and Tableau dashboards built on governed semantic models.",
      },
      {
        title: "Domain Analytics (SAS, Clinical & Banking)",
        description: "Specialized analytical workflows and reporting support for regulated clinical and financial environments.",
      },
    ],
    technologies: ["Python", "SQL", "Power BI", "Tableau", "SAS", "Azure Data Factory", "Snowflake", "ETL"],
    outcomes: [
      "Single source of truth for operational and executive reporting",
      "Reduced manual spreadsheet preparation",
      "Faster access to accurate business metrics",
    ],
    enquiryServiceValue: "Data and analytics",
  },
  {
    slug: "generative-ai-and-automation",
    title: "Generative AI & Automation",
    category: "Cloud & Data",
    tagline: "Practical, governed AI workflows built for measurable operational utility.",
    summary:
      "We design and integrate retrieval-augmented generation (RAG), document intelligence, and agentic workflows with human-in-the-loop controls and evaluation.",
    heroImage: "/assets/media/gen-ai-training-poster.webp",
    challenges: [
      "AI prototypes that fail accuracy, latency, or cost expectations in production",
      "Data privacy and access-control risks when connecting LLMs to internal documents",
      "Lack of structured evaluation benchmarks to measure model output quality",
    ],
    capabilities: [
      {
        title: "Enterprise Knowledge & RAG Systems",
        description: "Grounded question-answering over approved internal documentation with citation and access boundaries.",
      },
      {
        title: "Agentic & Workflow Automation",
        description: "Multi-step orchestration using Python, LangChain, LangGraph, and Model Context Protocol (MCP).",
      },
      {
        title: "Evaluation & Guardrails",
        description: "Automated evaluation datasets, prompt versioning, and human-review checkpoints.",
      },
    ],
    technologies: ["Python", "LangChain", "LangGraph", "MCP", "Vector Search", "FastAPI", "Evaluation Frameworks"],
    outcomes: [
      "Auditable, grounded AI outputs with clear source attribution",
      "Practical automation of repetitive triage and document workflows",
      "Teams trained to operate and evaluate AI systems responsibly",
    ],
    enquiryServiceValue: "Generative AI",
  },
  {
    slug: "enterprise-applications",
    title: "Enterprise Applications",
    category: "Enterprise & Security",
    tagline: "Specialist configuration, integration, and support for core enterprise platforms.",
    summary:
      "We help organizations configure, integrate, and maintain ServiceNow, Workday, SAS, and internal workflow platforms so business operations run smoothly.",
    heroImage: "/assets/media/team-collaboration-unbranded.webp",
    challenges: [
      "Underutilized enterprise platforms due to misaligned workflows",
      "Disconnected HR, ITSM, and finance systems requiring manual data entry",
      "Backlogs of configuration updates and user support tickets",
    ],
    capabilities: [
      {
        title: "ServiceNow & ITSM",
        description: "Workflow automation, service catalog configuration, incident/change management, and integrations.",
      },
      {
        title: "Workday & HR Systems",
        description: "Functional configuration, reporting, integration support, and operational administration.",
      },
      {
        title: "SAS & Domain Systems",
        description: "Clinical and banking SAS support, data preparation, and regulatory reporting workflows.",
      },
    ],
    technologies: ["ServiceNow", "Workday", "SAS", "MuleSoft", "REST APIs", "ITSM"],
    outcomes: [
      "Streamlined cross-department service and HR workflows",
      "Reduced manual data reconciliation across enterprise tools",
      "Dependable specialist coverage for ongoing platform enhancements",
    ],
    enquiryServiceValue: "ServiceNow",
  },
  {
    slug: "security-and-resilience",
    title: "Security & Resilience",
    category: "Enterprise & Security",
    tagline: "Security-conscious engineering, access governance, and operational continuity.",
    summary:
      "We embed secure coding practices, least-privilege access controls, and disaster-recovery readiness across applications and cloud infrastructure.",
    heroImage: "/assets/media/technical-support-unbranded.webp",
    challenges: [
      "Exposed configuration gaps, overly broad IAM permissions, or unpatched dependencies",
      "Lack of structured input validation, rate limiting, and audit trails",
      "Untested backup and recovery procedures for critical applications",
    ],
    capabilities: [
      {
        title: "Application & API Security",
        description: "Threat-aware code reviews, strict server-side validation, rate limiting, and dependency hygiene.",
      },
      {
        title: "Cloud Access & Perimeter Hardening",
        description: "Least-privilege IAM, private storage policies, security headers, and secret management.",
      },
      {
        title: "Operational Continuity",
        description: "Backup verification, health monitoring, and incident response playbooks.",
      },
    ],
    technologies: ["IAM", "CSP & Security Headers", "OWASP Practices", "Cloud Security", "Audit Logging"],
    outcomes: [
      "Reduced attack surface across web applications and APIs",
      "Stronger protection for customer and candidate data",
      "Clearer operational readiness for incidents and audits",
    ],
    enquiryServiceValue: "Security and resilience",
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return servicesData.find((s) => s.slug === slug);
}
