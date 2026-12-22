import Link from "next/link";
import { ArrowRight, CheckCircle2, Clock3, Headphones, ShieldCheck } from "lucide-react";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";
import ConsultationCTA from "../components/ConsultationCTA";

export const metadata = createPageMetadata(
  "Project Support & Coverage Models",
  "Compare focused technical support, contract support, 4-hour part-time, and 8-hour dedicated project support from RV IT Consulting.",
  "/project-support",
);

const supportModels = [
  {
    code: "01",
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
    code: "02",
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
    code: "03",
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
    code: "04",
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
        eyebrow="Project Support"
        title="Structured technical support aligned to your delivery rhythm."
        description="Choose focused technical intervention, contract support, 4-hour part-time coverage, or 8-hour dedicated engineering ownership."
        primaryCta={{ label: "Plan your coverage", href: "/contact?service=project-support" }}
        secondaryCta={{ label: "Explore dedicated teams", href: "/dedicated-teams" }}
        image={{
          src: "/assets/media/technical-support-unbranded.webp",
          alt: "Technical support specialists reviewing system operations",
        }}
      />

      {/* Principles Strip */}
      <section className="border-b border-slate-200 bg-white py-10">
        <div className="site-container grid gap-6 md:grid-cols-3">
          {[
            [Headphones, "Hands-on expertise", "Support stays close to your codebase, infrastructure, and active sprint priorities."],
            [Clock3, "Predictable availability", "Agreed daily overlap windows across North American, European, and Indian time zones."],
            [ShieldCheck, "Clear accountability", "Defined responsibilities, communication channels, and documented handovers."],
          ].map(([Icon, title, desc]) => {
            const IconComp = Icon as typeof Headphones;
            return (
              <div key={title as string} className="flex items-start gap-3.5">
                <IconComp size={20} className="mt-1 shrink-0 text-[#1456D9]" aria-hidden="true" />
                <div>
                  <h2 className="text-base font-bold text-[#071C39]">{title as string}</h2>
                  <p className="mt-1 text-sm text-slate-600">{desc as string}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Comparison Layout */}
      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="eyebrow">Coverage Comparison</p>
            <h2 className="mt-3 text-3xl font-bold text-[#071C39] sm:text-4xl">
              Compare support models side by side.
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded border border-slate-200 bg-white shadow-sm">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-[#071C39] text-xs font-bold uppercase tracking-wider text-white">
                  <th className="px-6 py-4">Model</th>
                  <th className="px-6 py-4">Coverage</th>
                  <th className="px-6 py-4">Best Suited For</th>
                  <th className="px-6 py-4">Included Scope</th>
                  <th className="px-6 py-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {supportModels.map((model) => (
                  <tr key={model.code} className="align-top hover:bg-slate-50">
                    <td className="px-6 py-5">
                      <span className="text-xs font-bold text-[#1456D9]">{model.code}</span>
                      <p className="mt-1 font-bold text-[#071C39]">{model.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{model.ownership}</p>
                    </td>
                    <td className="px-6 py-5">
                      <span className="inline-block rounded border border-slate-200 bg-[#F1F5F9] px-2.5 py-1 text-xs font-semibold text-[#071C39]">
                        {model.coverage}
                      </span>
                      <p className="mt-1.5 text-xs text-slate-500">{model.allocation}</p>
                    </td>
                    <td className="max-w-xs px-6 py-5 text-slate-600">{model.bestFor}</td>
                    <td className="px-6 py-5">
                      <ul className="space-y-1.5">
                        {model.included.map((item) => (
                          <li key={item} className="flex items-center gap-2 text-slate-700">
                            <CheckCircle2
                              size={15}
                              className="shrink-0 text-[#1456D9]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <Link
                        href="/contact?service=project-support"
                        className="inline-flex items-center gap-1 font-bold text-[#1456D9] hover:underline"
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
