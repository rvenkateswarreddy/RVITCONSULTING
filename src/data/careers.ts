export interface Vacancy {
  slug: string;
  id: string;
  title: string;
  department: string;
  location: string;
  workMode: "Remote" | "Hybrid" | "On-site";
  engagementType: "Full-time" | "Contract" | "Project Support";
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const activeVacancies: Vacancy[] = [
  {
    slug: "senior-java-fullstack-engineer",
    id: "RVIT-ENG-101",
    title: "Senior Java Full Stack Engineer",
    department: "Software Engineering",
    location: "USA (Remote) / India",
    workMode: "Remote",
    engagementType: "Full-time",
    experience: "5+ years",
    summary:
      "Design and deliver enterprise backend services in Java/Spring Boot paired with modern React or Angular frontends for international client platforms.",
    responsibilities: [
      "Architect and implement RESTful microservices using Java and Spring Boot",
      "Build accessible, responsive frontend modules in React or Angular with TypeScript",
      "Participate in peer code reviews, automated testing, and CI/CD release pipelines",
    ],
    requirements: [
      "5+ years of production experience with Java, Spring Boot, and SQL/NoSQL databases",
      "Strong frontend proficiency in React or Angular",
      "Experience with Docker, Git workflows, and cloud deployments (AWS or Azure)",
    ],
  },
  {
    slug: "cloud-devops-engineer-azure-aws",
    id: "RVIT-CLD-102",
    title: "Cloud & DevOps Engineer (Azure / AWS)",
    department: "Cloud & DevOps",
    location: "USA / Europe / India",
    workMode: "Hybrid",
    engagementType: "Contract",
    experience: "4+ years",
    summary:
      "Automate cloud infrastructure provisioning, harden CI/CD pipelines, and improve production observability across client environments.",
    responsibilities: [
      "Maintain Infrastructure as Code using Terraform across Azure and AWS",
      "Build and optimize CI/CD pipelines in Azure DevOps and GitHub Actions",
      "Monitor system reliability, incident response, and security baselines",
    ],
    requirements: [
      "4+ years of hands-on experience in AWS or Microsoft Azure",
      "Proficiency with Terraform, Docker, Kubernetes, and Linux administration",
      "Strong understanding of IAM, networking, and automated release gates",
    ],
  },
  {
    slug: "data-engineer-power-bi-specialist",
    id: "RVIT-DAT-103",
    title: "Data Engineer & Power BI Specialist",
    department: "Data & Analytics",
    location: "USA / India",
    workMode: "Remote",
    engagementType: "Full-time",
    experience: "3+ years",
    summary:
      "Build dependable ETL/ELT pipelines in SQL and Python and deliver executive-ready Power BI semantic models and dashboards.",
    responsibilities: [
      "Design and maintain automated data ingestion and transformation workflows",
      "Develop governed Power BI datasets, DAX measures, and operational reports",
      "Collaborate with business analysts to validate KPI definitions and data quality",
    ],
    requirements: [
      "3+ years of experience with SQL, Python, and cloud data warehousing",
      "Proven track record building production Power BI dashboards",
      "Strong data modeling and performance tuning skills",
    ],
  },
  {
    slug: "generative-ai-python-engineer",
    id: "RVIT-AI-104",
    title: "Generative AI & Python Engineer",
    department: "AI & Automation",
    location: "Remote (Global)",
    workMode: "Remote",
    engagementType: "Project Support",
    experience: "3+ years",
    summary:
      "Build retrieval-augmented generation (RAG) pipelines, evaluation harnesses, and agentic workflows using Python, LangChain, and LangGraph.",
    responsibilities: [
      "Implement grounded RAG and document-processing APIs in Python",
      "Develop multi-step agentic workflows with LangGraph and MCP integrations",
      "Create structured evaluation datasets to measure accuracy and latency",
    ],
    requirements: [
      "Strong Python engineering background (FastAPI, async workflows, testing)",
      "Hands-on experience with LLM APIs, vector databases, and LangChain/LangGraph",
      "Commitment to responsible AI guardrails and data privacy",
    ],
  },
  {
    slug: "servicenow-platform-consultant",
    id: "RVIT-ENT-105",
    title: "ServiceNow Platform Consultant",
    department: "Enterprise Applications",
    location: "USA / India",
    workMode: "Remote",
    engagementType: "Contract",
    experience: "4+ years",
    summary:
      "Configure, customize, and support ServiceNow ITSM and workflow automation modules for enterprise operations teams.",
    responsibilities: [
      "Configure ServiceNow ITSM workflows, catalog items, and business rules",
      "Integrate ServiceNow with identity, monitoring, and HR platforms via REST APIs",
      "Provide ongoing technical support and release documentation",
    ],
    requirements: [
      "4+ years of ServiceNow administration and development experience",
      "Strong knowledge of ITSM processes, Flow Designer, and scripting",
      "Clear stakeholder communication and documentation habits",
    ],
  },
  {
    slug: "technical-recruiter-us-it-staffing",
    id: "RVIT-TAL-106",
    title: "Technical Recruiter (US & Global IT Staffing)",
    department: "Talent & Recruitment",
    location: "India (Hybrid / Remote)",
    workMode: "Hybrid",
    engagementType: "Full-time",
    experience: "2+ years",
    summary:
      "Partner with hiring managers and account leads to source, screen, and place software, cloud, data, and enterprise platform specialists.",
    responsibilities: [
      "Manage end-to-end sourcing and technical screening for US and international roles",
      "Build and maintain a vetted talent pipeline across core engineering domains",
      "Coordinate interviews, client feedback, and consultant onboarding",
    ],
    requirements: [
      "2+ years in US IT recruitment or international technology staffing",
      "Strong understanding of modern software, cloud, and data roles",
      "Excellent written and verbal communication skills",
    ],
  },
];

export const talentNetworkDomains = [
  {
    title: "Software Engineering",
    roles: ["Java Full Stack", "Spring Boot", "Python", "Node.js", ".NET", "React", "Angular", "Microservices"],
  },
  {
    title: "Mobile & Experience",
    roles: ["iOS (Swift)", "Android (Kotlin)", "React Native", "Flutter", "UI/UX Design", "Accessibility Engineering"],
  },
  {
    title: "Data, AI & Analytics",
    roles: ["Data Science", "Generative AI", "Data Engineering", "Power BI", "Tableau", "SQL", "SAS (Clinical & Banking)"],
  },
  {
    title: "Cloud, DevOps & Infrastructure",
    roles: ["AWS Cloud", "Azure Cloud", "GCP", "Azure DevOps", "Kubernetes", "Terraform", "SRE", "Linux Administration"],
  },
  {
    title: "Enterprise Platforms",
    roles: ["ServiceNow", "Workday", "Salesforce", "SAP", "Oracle", "MuleSoft", "UiPath RPA"],
  },
  {
    title: "Quality, Security & Support",
    roles: ["QA Automation", "SDET", "Performance Testing", "Cybersecurity", "Production Support", "Technical Support"],
  },
] as const;

export function getVacancyBySlug(slug: string): Vacancy | undefined {
  return activeVacancies.find((v) => v.slug === slug);
}
