import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers, Users } from "lucide-react";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";
import ConsultationCTA from "../components/ConsultationCTA";

export const metadata = createPageMetadata(
  "Dedicated Engineering Teams",
  "Scale your product and platform delivery with cross-functional dedicated engineering teams from RV IT Consulting.",
  "/dedicated-teams",
);

export default function DedicatedTeamsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Dedicated Engineering Teams"
        title="Cross-functional delivery squads integrated into your engineering culture."
        description="When your roadmap demands sustained velocity, we assemble and manage dedicated engineers, QA specialists, and cloud architects aligned to your tooling and sprint cadence."
        primaryCta={{ label: "Discuss a dedicated team", href: "/contact?service=dedicated-teams" }}
        secondaryCta={{ label: "Compare project support", href: "/project-support" }}
        image={{
          src: "/assets/media/home-delivery-team.jpg",
          alt: "Dedicated software engineering team in a sprint planning session",
        }}
      />

      <section className="section-pad bg-white">
        <div className="site-container">
          <div className="grid gap-8 lg:grid-cols-3">
            {[
              {
                icon: Users,
                title: "Integrated Sprint Cadence",
                body: "Your squad operates inside your Git repositories, Jira/Linear boards, CI/CD pipelines, and daily standups.",
              },
              {
                icon: Layers,
                title: "Balanced Role Composition",
                body: "Combine backend, frontend, mobile, QA automation, and DevOps capabilities matched to each release phase.",
              },
              {
                icon: CheckCircle2,
                title: "Long-Term Continuity",
                body: "Retain institutional knowledge, architectural documentation, and predictable monthly capacity.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded border border-slate-200 bg-[#F1F5F9] p-6">
                <Icon size={22} className="text-[#1456D9]" aria-hidden="true" />
                <h2 className="mt-4 text-xl font-bold text-[#071C39]">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded border border-slate-200 bg-[#071C39] p-8 text-white md:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div>
                <h2 className="text-2xl font-bold !text-white">
                  Looking to hire permanent or contract individuals instead?
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  Explore our IT Staffing &amp; Recruitment services for direct employer hiring.
                </p>
              </div>
              <Link href="/staffing" className="btn-light shrink-0">
                IT Staffing &amp; Recruitment <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
