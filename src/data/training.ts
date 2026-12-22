export interface TrainingProgram {
  slug: string;
  title: string;
  category: string;
  duration: string;
  format: string;
  summary: string;
  audience: string[];
  outcomes: string[];
  syllabus: {
    module: string;
    topics: string[];
  }[];
}

export const trainingProgramsData: TrainingProgram[] = [
  {
    slug: "cloud-and-devops-enablement",
    title: "Cloud & DevOps Enablement",
    category: "Cloud, DevOps & Operations",
    duration: "8–12 weeks (customizable for teams)",
    format: "Instructor-led labs + real deployment projects",
    summary:
      "Practical engineering training on AWS, Microsoft Azure, Docker, Kubernetes, Terraform, and CI/CD automation for delivery teams.",
    audience: ["Software engineers", "Systems administrators", "Release & QA engineers"],
    outcomes: [
      "Provision repeatable cloud environments using Terraform",
      "Build automated CI/CD pipelines with quality and security gates",
      "Operate containerized workloads with structured logging and alerts",
    ],
    syllabus: [
      {
        module: "Cloud Architecture Foundations",
        topics: ["IAM & least-privilege security", "VPC networking", "Compute & storage patterns"],
      },
      {
        module: "Containers & Orchestration",
        topics: ["Docker image optimization", "Kubernetes deployments & services", "Health probes & scaling"],
      },
      {
        module: "Infrastructure as Code & CI/CD",
        topics: ["Terraform state & modules", "Azure DevOps & GitHub Actions", "Observability & incident runbooks"],
      },
    ],
  },
  {
    slug: "data-science-and-analytics",
    title: "Data Science, SQL & Power BI Analytics",
    category: "AI, Data & Analytics",
    duration: "10–14 weeks",
    format: "Hands-on workshops + business reporting capstones",
    summary:
      "Applied data engineering, SQL modeling, Python analytics, and Power BI dashboard design for analysts and technical teams.",
    audience: ["Data analysts", "Business analysts", "Developers transitioning to data"],
    outcomes: [
      "Write performant SQL queries and build clean dimensional data models",
      "Automate data cleaning and exploratory analysis in Python",
      "Deliver governed Power BI dashboards for executive decision-making",
    ],
    syllabus: [
      {
        module: "SQL & Data Modeling",
        topics: ["Relational & star schemas", "Window functions & query tuning", "ETL fundamentals"],
      },
      {
        module: "Python for Data & ML Foundations",
        topics: ["Pandas & NumPy workflows", "Data validation", "Applied supervised & unsupervised models"],
      },
      {
        module: "Business Intelligence with Power BI",
        topics: ["Power Query transformations", "DAX measures", "Role-based dashboard design"],
      },
    ],
  },
  {
    slug: "full-stack-engineering",
    title: "Full Stack Java & Python Engineering",
    category: "Software Engineering",
    duration: "12–16 weeks",
    format: "Project-based cohort or corporate academy",
    summary:
      "End-to-end enterprise application development covering Java/Spring Boot or Python backends, React/TypeScript frontends, APIs, and testing.",
    audience: ["Engineering graduates", "Junior-to-mid developers", "Cross-skilling delivery teams"],
    outcomes: [
      "Build modular REST APIs with proper validation and error handling",
      "Develop accessible, responsive React/TypeScript interfaces",
      "Write automated unit/integration tests and deploy via CI/CD",
    ],
    syllabus: [
      {
        module: "Backend Engineering & APIs",
        topics: ["Java Spring Boot / Python FastAPI", "Database persistence", "Authentication & API security"],
      },
      {
        module: "Modern Frontend Engineering",
        topics: ["TypeScript & React", "State & form management", "Web accessibility & performance"],
      },
      {
        module: "Testing & Delivery Readiness",
        topics: ["Automated test suites", "Git collaboration", "Containerized deployment"],
      },
    ],
  },
  {
    slug: "enterprise-platforms-training",
    title: "Enterprise Platforms (ServiceNow, Workday & SAS)",
    category: "Enterprise Platforms",
    duration: "6–10 weeks",
    format: "Role-based functional & technical enablement",
    summary:
      "Focused platform training for ITSM workflow configuration in ServiceNow, Workday operations, and SAS clinical/banking analytics.",
    audience: ["Platform administrators", "ITSM & HRIS specialists", "Clinical & banking data analysts"],
    outcomes: [
      "Configure enterprise workflows and reporting accurately",
      "Understand domain compliance and data governance requirements",
      "Support production platform operations with confidence",
    ],
    syllabus: [
      {
        module: "Platform Architecture & Governance",
        topics: ["Role-based access & data models", "Workflow design", "Change management"],
      },
      {
        module: "Configuration & Integration",
        topics: ["Catalog & process automation", "API & data import/export", "Testing & release readiness"],
      },
      {
        module: "Domain Practice",
        topics: ["ITSM & HR operations", "Clinical & banking SAS reporting", "Production troubleshooting"],
      },
    ],
  },
];

export function getTrainingBySlug(slug: string): TrainingProgram | undefined {
  return trainingProgramsData.find((t) => t.slug === slug);
}
