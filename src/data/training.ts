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
    slug: "ai-and-machine-learning",
    title: "AI & Machine Learning",
    category: "AI & Data",
    duration: "12–16 weeks",
    format: "Hands-on labs + applied model evaluation projects",
    summary:
      "Applied machine learning, Python modeling, feature engineering, generative AI integration, and model evaluation for engineering and analytics teams.",
    audience: ["Software engineers", "Data analysts", "Technical leads"],
    outcomes: [
      "Build supervised and unsupervised machine learning pipelines in Python",
      "Evaluate model accuracy, drift, and generalization on structured datasets",
      "Integrate LLM and retrieval workflows with clear guardrails",
    ],
    syllabus: [
      {
        module: "Python & Statistical Foundations",
        topics: ["NumPy, Pandas & data preparation", "Exploratory analysis", "Validation splits"],
      },
      {
        module: "Machine Learning Workflows",
        topics: ["Regression & classification", "Tree-based ensembles", "Feature engineering & tuning"],
      },
      {
        module: "Applied AI & Deployment",
        topics: ["Model serving via FastAPI", "LLM & RAG integration", "Monitoring & evaluation"],
      },
    ],
  },
  {
    slug: "python-programming",
    title: "Python Engineering & Automation",
    category: "Software & Automation",
    duration: "8–12 weeks",
    format: "Instructor-led coding labs + real-world scripting projects",
    summary:
      "Core Python programming, object-oriented design, API development, data processing, and workflow automation for developers and analysts.",
    audience: ["Developers", "QA & DevOps engineers", "Data professionals"],
    outcomes: [
      "Write clean, modular, testable Python applications",
      "Build REST APIs and automate data/file processing workflows",
      "Prepare for backend, data engineering, or AI engineering tracks",
    ],
    syllabus: [
      {
        module: "Core Python & Data Structures",
        topics: ["Syntax, functions & modules", "OOP & error handling", "Virtual environments & packaging"],
      },
      {
        module: "APIs & Data Handling",
        topics: ["REST consumption & FastAPI", "JSON, CSV & SQL integration", "Automated testing with pytest"],
      },
      {
        module: "Automation & Tooling",
        topics: ["CLI utilities", "Scheduled data jobs", "Git & code quality checks"],
      },
    ],
  },
  {
    slug: "dotnet-full-stack-development",
    title: ".NET Full Stack Development",
    category: "Software Engineering",
    duration: "12–16 weeks",
    format: "Project-based enterprise cohort",
    summary:
      "End-to-end enterprise application development with C#, ASP.NET Core, Entity Framework, SQL Server, REST APIs, and modern React or Angular frontends.",
    audience: ["Full stack developers", "Backend .NET engineers", "Enterprise delivery teams"],
    outcomes: [
      "Architect and build ASP.NET Core Web APIs with clean domain layers",
      "Model relational schemas and optimize queries in SQL Server",
      "Connect secure .NET backends to responsive TypeScript frontends",
    ],
    syllabus: [
      {
        module: "C# & ASP.NET Core Backend",
        topics: ["C# modern features", "ASP.NET Core Web API & middleware", "Dependency injection & auth"],
      },
      {
        module: "Data & Persistence",
        topics: ["Entity Framework Core", "SQL Server indexing & stored procedures", "Validation & logging"],
      },
      {
        module: "Frontend & Cloud Delivery",
        topics: ["React / Angular with TypeScript", "xUnit integration testing", "Azure App Service & CI/CD"],
      },
    ],
  },
  {
    slug: "azure-cloud-and-devops",
    title: "Microsoft Azure & DevOps",
    category: "Cloud & DevOps",
    duration: "8–12 weeks",
    format: "Instructor-led labs + infrastructure automation projects",
    summary:
      "Practical engineering training on Microsoft Azure infrastructure, Azure DevOps CI/CD pipelines, Docker, AKS (Kubernetes), and Terraform.",
    audience: ["Cloud engineers", "DevOps & release engineers", "Software developers"],
    outcomes: [
      "Provision repeatable Azure environments using Terraform and ARM/Bicep",
      "Build automated Azure DevOps build and release pipelines with security gates",
      "Operate containerized workloads on AKS with centralized monitoring",
    ],
    syllabus: [
      {
        module: "Azure Core Infrastructure",
        topics: ["Entra ID & RBAC", "Virtual Networks & App Services", "Storage & Key Vault"],
      },
      {
        module: "Containers & Kubernetes (AKS)",
        topics: ["Docker image optimization", "Azure Container Registry & AKS", "Scaling & health probes"],
      },
      {
        module: "Azure DevOps & Observability",
        topics: ["YAML CI/CD pipelines", "Terraform state management", "Azure Monitor & Log Analytics"],
      },
    ],
  },
  {
    slug: "power-bi-analytics",
    title: "Power BI & Business Intelligence",
    category: "Data & Analytics",
    duration: "6–10 weeks",
    format: "Hands-on workshops + executive reporting capstones",
    summary:
      "Enterprise data modeling, Power Query transformations, DAX calculations, and governed Power BI dashboard design for business and data teams.",
    audience: ["Data analysts", "BI developers", "Finance & operations analysts"],
    outcomes: [
      "Clean and transform multi-source datasets using Power Query",
      "Design star-schema semantic models and write accurate DAX measures",
      "Publish role-based, row-level-secured Power BI dashboards",
    ],
    syllabus: [
      {
        module: "Data Ingestion & Power Query",
        topics: ["Connecting SQL, Excel & APIs", "M language transformations", "Data quality checks"],
      },
      {
        module: "Semantic Modeling & DAX",
        topics: ["Star schema relationships", "Time-intelligence & CALCULATE", "Performance analyzer"],
      },
      {
        module: "Visualization & Governance",
        topics: ["Executive dashboard layout", "Row-level security (RLS)", "Power BI Service workspaces"],
      },
    ],
  },
  {
    slug: "salesforce-platform",
    title: "Salesforce Administration & Development",
    category: "Enterprise Platforms",
    duration: "8–12 weeks",
    format: "Role-based platform labs + workflow projects",
    summary:
      "Comprehensive Salesforce training covering Sales & Service Cloud configuration, Flow automation, Apex, Lightning Web Components (LWC), and integrations.",
    audience: ["Salesforce administrators", "CRM developers", "Enterprise platform analysts"],
    outcomes: [
      "Configure custom objects, security models, reports, and Salesforce Flows",
      "Develop Apex triggers, batch jobs, and Lightning Web Components",
      "Integrate Salesforce with external systems via REST APIs",
    ],
    syllabus: [
      {
        module: "Platform Configuration & Security",
        topics: ["Data model & relationships", "Profiles, permission sets & sharing", "Reports & dashboards"],
      },
      {
        module: "Automation & Apex",
        topics: ["Flow Builder patterns", "Apex classes, triggers & SOQL", "Apex unit testing"],
      },
      {
        module: "Lightning Web Components & APIs",
        topics: ["LWC architecture", "REST integrations", "Deployment & change sets"],
      },
    ],
  },
  {
    slug: "workday-hcm-and-integrations",
    title: "Workday HCM & Integrations",
    category: "Enterprise Platforms",
    duration: "6–10 weeks",
    format: "Functional & technical enablement workshops",
    summary:
      "Focused Workday training covering Core HCM, business process configuration, security groups, custom reporting, calculated fields, and EIB/Studio integrations.",
    audience: ["HRIS specialists", "Workday functional analysts", "Integration consultants"],
    outcomes: [
      "Configure supervisory organizations, staffing models, and business processes",
      "Build custom reports and calculated fields for HR and finance stakeholders",
      "Design and troubleshoot EIB and core connector integrations",
    ],
    syllabus: [
      {
        module: "Workday Core HCM & Security",
        topics: ["Organizations & job profiles", "Business process framework", "Role-based & user-based security"],
      },
      {
        module: "Reporting & Calculated Fields",
        topics: ["Advanced & matrix reports", "Calculated field functions", "Scheduled report distribution"],
      },
      {
        module: "Integrations",
        topics: ["EIB inbound & outbound", "Core Connectors & Document Transformation", "Error handling"],
      },
    ],
  },
  {
    slug: "sas-clinical",
    title: "SAS Clinical Programming",
    category: "Clinical & Life Sciences",
    duration: "10–14 weeks",
    format: "Domain-aligned clinical programming labs",
    summary:
      "Specialized SAS programming for clinical trials, covering Base SAS, SAS/SQL, SAS Macros, CDISC SDTM/ADaM standards, and Tables, Listings & Figures (TLFs).",
    audience: ["Clinical data analysts", "Life sciences graduates", "Biostatistics support teams"],
    outcomes: [
      "Process raw clinical trial datasets using Base SAS, PROC SQL, and Macros",
      "Map and validate datasets according to CDISC SDTM and ADaM standards",
      "Generate submission-ready Tables, Listings, and Figures (TLFs)",
    ],
    syllabus: [
      {
        module: "Base SAS, PROC SQL & Macros",
        topics: ["DATA step processing", "PROC SQL joins & summaries", "Reusable SAS Macro utilities"],
      },
      {
        module: "CDISC SDTM & ADaM Standards",
        topics: ["Clinical trial domain mapping", "SDTM & ADaM specifications", "Dataset validation"],
      },
      {
        module: "TLF Generation & Reporting",
        topics: ["PROC REPORT & PROC TABULATE", "Safety & efficacy tables", "Quality control & double programming"],
      },
    ],
  },
];

export function getTrainingBySlug(slug: string): TrainingProgram | undefined {
  return trainingProgramsData.find((t) => t.slug === slug);
}
