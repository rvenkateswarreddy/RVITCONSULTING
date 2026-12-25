import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";

export const metadata = createPageMetadata(
  "Dedicated Engineering Teams",
  "Scale your product and platform delivery with cross-functional dedicated engineering teams from RV IT Consulting.",
  "/dedicated-teams",
);

export default function DedicatedTeamsPage() {
  return (
    <div>
      <PageHero
        title="Cross-functional engineering squads integrated into your workflow."
        description="When your roadmap demands sustained velocity, we assemble dedicated engineers, QA specialists, and cloud architects aligned to your tooling and sprint cadence."
        primaryCta={{ label: "Discuss a dedicated team", href: "/contact?service=dedicated-teams" }}
        secondaryCta={{ label: "Compare project support", href: "/project-support" }}
        image={{
          src: "/assets/media/home-delivery-team.jpg",
          alt: "Dedicated software engineering team in a sprint planning session",
        }}
        surface="white"
      />

      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <h2 className="text-2xl font-bold text-[#071C39] sm:text-3xl">
                How dedicated teams operate
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Squads work directly inside your repositories, issue trackers, and CI/CD pipelines
                so architectural knowledge stays with your organization.
              </p>
            </div>

            <div className="col-span-4 divide-y divide-slate-200 border-y border-slate-200 bg-white md:col-span-8 lg:col-span-7">
              {[
                [
                  "Integrated sprint cadence",
                  "Engineers participate in your standups, backlog grooming, and release reviews.",
                ],
                [
                  "Balanced role composition",
                  "Combine backend, frontend, mobile, QA automation, and DevOps specialists as needed.",
                ],
                [
                  "Long-term continuity",
                  "Retain institutional context, documentation, and predictable monthly capacity.",
                ],
              ].map(([title, body]) => (
                <div key={title} className="p-6">
                  <h3 className="text-lg font-bold text-[#071C39]">{title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-slate-300 pt-10 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-xl font-bold text-[#071C39]">
                Looking to hire permanent or contract individuals instead?
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Explore our IT Staffing &amp; Recruitment services for direct employer hiring.
              </p>
            </div>
            <Link href="/staffing" className="btn-primary shrink-0">
              IT Staffing &amp; Recruitment <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
