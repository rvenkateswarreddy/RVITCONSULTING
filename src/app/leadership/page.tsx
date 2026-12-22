import Link from "next/link";
import { ArrowRight, Compass, ShieldCheck, Users } from "lucide-react";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";
import ConsultationCTA from "../components/ConsultationCTA";

export const metadata = createPageMetadata(
  "Leadership & Delivery Governance",
  "How RV IT Consulting structures technical leadership, delivery accountability, and client governance.",
  "/leadership",
);

export default function LeadershipPage() {
  return (
    <div>
      <PageHero
        eyebrow="Leadership & Governance"
        title="Accountable technical leadership across every engagement."
        description="Our practice is organized around hands-on engineering governance, direct client communication, and transparent delivery ownership."
        primaryCta={{ label: "Connect with our team", href: "/contact" }}
        secondaryCta={{ label: "About RV IT Consulting", href: "/about" }}
      />

      <section className="section-pad bg-white">
        <div className="site-container">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                icon: Compass,
                title: "Engineering Practice Lead",
                body: "Oversees solution architecture, code quality standards, security baselines, and technical delivery across web, mobile, cloud, and data engagements.",
              },
              {
                icon: Users,
                title: "Talent & Staffing Governance",
                body: "Leads technical vetting, consultant onboarding, and employer alignment across North America, Europe, and India.",
              },
              {
                icon: ShieldCheck,
                title: "Corporate Learning & Enablement",
                body: "Designs applied curricula, lab evaluations, and enterprise upskilling programs including our 18-week Python, GenAI & Agentic AI track.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded border border-slate-200 bg-[#F1F5F9] p-6">
                <Icon size={22} className="text-[#1456D9]" aria-hidden="true" />
                <h2 className="mt-4 text-xl font-bold text-[#071C39]">{title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 rounded border border-slate-200 bg-[#F1F5F9] p-8">
            <h2 className="text-2xl font-bold text-[#071C39]">Direct Engagement Policy</h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-slate-600">
              Client enquiries submitted through our website or sent to{" "}
              <a href="mailto:contact@rvit.co.in" className="font-semibold text-[#1456D9] underline">
                contact@rvit.co.in
              </a>{" "}
              are routed directly to the relevant practice lead so initial discovery conversations
              focus immediately on technical scope, timeline, and delivery fit.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
            >
              Start a discovery conversation <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
