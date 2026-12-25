import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";

export const metadata = createPageMetadata(
  "Project Support & Coverage Models",
  "Compare focused technical support, contract support, 4-hour part-time, and 8-hour dedicated project support from RV IT Consulting.",
  "/project-support",
);

const supportModels = [
  {
    title: "Focused Technical Support",
    coverage: "On-demand / Issue-driven",
    bestFor: "Unblocking an architectural decision, integration issue, or production incident.",
    allocation: "Targeted hours",
    ownership: "Advisory & troubleshooting",
    included: [
      "Root-cause triage & debugging",
      "Code & architecture review",
      "API, cloud, or DevOps unblockers",
    ],
  },
  {
    title: "Contract Support",
    coverage: "Defined project window",
    bestFor: "Milestones, release surges, or temporary specialist skill gaps.",
    allocation: "Fixed term / Milestone",
    ownership: "Scoped work packages",
    included: [
      "Specialist engineering capacity",
      "Clear deliverable milestones",
      "Documentation & handover",
    ],
  },
  {
    title: "Part-Time Coverage",
    coverage: "4 hours per day",
    bestFor: "Teams needing dependable daily progress without a full-time allocation.",
    allocation: "20 hours / week",
    ownership: "Daily sprint & review cadence",
    included: [
      "Consistent daily overlap window",
      "Feature implementation & PR reviews",
      "Cost-efficient continuity",
    ],
  },
  {
    title: "Dedicated Coverage",
    coverage: "8 hours per day",
    bestFor: "Active programs requiring full-time ownership and deep product context.",
    allocation: "40 hours / week",
    ownership: "Embedded team member",
    included: [
      "Full-day engineering ownership",
      "Direct sprint & standup participation",
      "Production & release continuity",
    ],
  },
] as const;

export default function ProjectSupportPage() {
  return (
    <div>
      <PageHero
        title="Technical project support aligned to your delivery rhythm."
        description="Choose focused technical intervention, contract support, 4-hour part-time coverage, or 8-hour dedicated engineering ownership."
        primaryCta={{ label: "Plan your coverage", href: "/contact?service=project-support" }}
        secondaryCta={{ label: "Explore dedicated teams", href: "/dedicated-teams" }}
        image={{
          src: "/assets/media/technical-support-unbranded.webp",
          alt: "Technical support specialists reviewing system operations",
        }}
        surface="white"
      />

      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-[#071C39]">Compare support models</h2>
            <p className="mt-2 text-base text-slate-600">
              Select the daily availability and ownership level that matches your current workload.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto border border-slate-200 bg-white">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#071C39] text-xs font-semibold uppercase tracking-wider text-white">
                  <th className="px-6 py-4">Model</th>
                  <th className="px-6 py-4">Coverage</th>
                  <th className="px-6 py-4">Best Suited For</th>
                  <th className="px-6 py-4">Included Scope</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {supportModels.map((model) => (
                  <tr key={model.title} className="align-top hover:bg-slate-50">
                    <td className="px-6 py-5">
                      <p className="font-bold text-[#071C39]">{model.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{model.ownership}</p>
                    </td>
                    <td className="px-6 py-5">
                      <p className="font-semibold text-[#071C39]">{model.coverage}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{model.allocation}</p>
                    </td>
                    <td className="max-w-xs px-6 py-5 text-slate-600">{model.bestFor}</td>
                    <td className="px-6 py-5">
                      <ul className="space-y-1 text-slate-700">
                        {model.included.map((item) => (
                          <li key={item}>• {item}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <Link
                        href="/contact?service=project-support"
                        className="inline-flex items-center gap-1 font-semibold text-[#1456D9] hover:underline"
                      >
                        Request <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
