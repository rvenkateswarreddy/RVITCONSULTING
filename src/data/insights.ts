export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedDate: string;
  summary: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const insightsData: InsightArticle[] = [
  {
    slug: "incremental-cloud-modernization-without-disruption",
    title: "Incremental Cloud Modernization Without Disrupting Core Operations",
    category: "Cloud & Architecture",
    readTime: "5 min read",
    publishedDate: "2026-11-12",
    summary:
      "Why big-bang rewrites rarely succeed in enterprise environments—and how phased API boundaries, infrastructure as code, and observability reduce migration risk.",
    sections: [
      {
        heading: "Start with business boundaries, not server inventories",
        paragraphs: [
          "Many modernization initiatives stall because teams treat cloud migration purely as a lift-and-shift infrastructure exercise. Moving an unmodularized monolith onto cloud virtual machines often increases operating cost without improving release velocity.",
          "A more dependable approach begins by mapping which business workflows change frequently and which core systems simply need stability. Extracting high-change capabilities behind clean API contracts lets teams modernize incrementally while keeping production operations predictable.",
        ],
      },
      {
        heading: "Automate environments before moving workloads",
        paragraphs: [
          "Every target cloud environment should be defined declaratively with Infrastructure as Code before application workloads arrive. Consistent networking, IAM baselines, and centralized logging ensure staging behaves like production.",
        ],
      },
    ],
  },
  {
    slug: "evaluating-generative-ai-beyond-demos",
    title: "Evaluating Generative AI Systems Beyond the Prototype Demo",
    category: "Generative AI",
    readTime: "6 min read",
    publishedDate: "2026-10-28",
    summary:
      "Moving enterprise GenAI from proof-of-concept to reliable production requires evaluation datasets, grounded retrieval, and explicit access boundaries.",
    sections: [
      {
        heading: "Why demos mislead production readiness",
        paragraphs: [
          "A curated five-prompt demo rarely exposes how a retrieval-augmented generation (RAG) pipeline handles ambiguous queries, outdated source documents, or strict role-based permissions.",
          "Before deploying internal knowledge assistants or agentic workflows, engineering teams need a repeatable evaluation dataset covering accuracy, citation fidelity, latency, and refusal behavior when source evidence is missing.",
        ],
      },
      {
        heading: "Design for human oversight and auditability",
        paragraphs: [
          "High-trust enterprise workflows—such as claims triage, IT operations copilots, or policy lookup—benefit from explicit human-in-the-loop checkpoints and structured logging of retrieved context.",
        ],
      },
    ],
  },
  {
    slug: "structuring-project-support-for-engineering-continuity",
    title: "Structuring Project Support for Engineering Continuity",
    category: "Delivery & Talent",
    readTime: "4 min read",
    publishedDate: "2026-09-19",
    summary:
      "How 4-hour and 8-hour technical support models help delivery leaders unblock critical milestones without compromising code quality or ownership.",
    sections: [
      {
        heading: "Matching coverage to actual workload",
        paragraphs: [
          "Not every delivery bottleneck requires a full-time permanent hire or a multi-month agency retainer. When a team faces a specific integration blocker, release backlog, or temporary capacity gap, right-sized daily coverage keeps momentum without inflating overhead.",
          "Clear onboarding—defined repositories, access boundaries, and a daily communication rhythm—allows part-time (4-hour) and full-time (8-hour) specialists to contribute meaningfully from week one.",
        ],
      },
    ],
  },
];

export function getInsightBySlug(slug: string): InsightArticle | undefined {
  return insightsData.find((a) => a.slug === slug);
}
