import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";

export const metadata = createPageMetadata(
  "Leadership & Delivery Governance",
  "How RV IT Consulting structures technical leadership, delivery accountability, and client governance.",
  "/leadership",
);

export default function LeadershipPage() {
  return (
    <div>
      <PageHero
        title="Accountable technical leadership across every engagement."
        description="Our practice is organized around hands-on engineering governance, direct client communication, and transparent delivery ownership."
        primaryCta={{ label: "Connect with our team", href: "/contact" }}
        secondaryCta={{ label: "About RV IT Consulting", href: "/about" }}
        surface="white"
      />

      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <h2 className="text-2xl font-bold text-[#071C39] sm:text-3xl">
                Practice governance
              </h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Every consulting engagement, staffing mandate, and corporate training cohort is
                overseen by a dedicated practice lead.
              </p>
            </div>

            <div className="col-span-4 divide-y divide-slate-200 border-y border-slate-200 bg-white md:col-span-8 lg:col-span-7">
              {[
                [
                  "Engineering Practice",
                  "Oversees solution architecture, code quality standards, security baselines, and technical delivery across web, mobile, cloud, and data engagements.",
                ],
                [
                  "Talent & Staffing Operations",
                  "Leads technical vetting, consultant onboarding, and employer alignment across North America, Europe, and India.",
                ],
                [
                  "Corporate Learning",
                  "Designs applied curricula, lab evaluations, and enterprise upskilling programs including our 18-week Python, GenAI & Agentic AI track.",
                ],
              ].map(([title, body]) => (
                <div key={title} className="p-6">
                  <h3 className="text-lg font-bold text-[#071C39]">{title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{body}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 border-t border-slate-300 pt-10">
            <h2 className="text-xl font-bold text-[#071C39]">Direct Engagement Policy</h2>
            <p className="mt-2 max-w-3xl text-base leading-7 text-slate-600">
              Enquiries submitted through our website or sent to{" "}
              <a href="mailto:contact@rvit.co.in" className="font-semibold text-[#1456D9] underline">
                contact@rvit.co.in
              </a>{" "}
              are routed directly to the relevant practice lead so initial conversations focus on
              technical scope, timeline, and delivery fit.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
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
