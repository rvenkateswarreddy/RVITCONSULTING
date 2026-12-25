import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";

export const metadata = createPageMetadata(
  "Professional Profile Services",
  "Resume positioning, LinkedIn optimization, technical skill framing, and interview readiness for IT professionals.",
  "/profile-services",
);

const profileServices = [
  "Technical resume restructuring and role-aligned positioning",
  "LinkedIn profile clarity for engineering, cloud, data, and platform roles",
  "Project and architecture summary articulation",
  "Local and international market readiness",
  "Technical and behavioral interview preparation",
  "Consultant profile presentation for client engagements",
];

export default function ProfileServicesPage() {
  return (
    <div>
      <PageHero
        context="For Professionals"
        title="Present your engineering experience with clarity and credibility."
        description="Structured profile development, resume positioning, and interview readiness for software engineers, cloud specialists, data analysts, and enterprise platform consultants."
        primaryCta={{ label: "Enquire about profile services", href: "/contact?service=profile-services" }}
        secondaryCta={{ label: "Browse open roles", href: "/careers" }}
        image={{
          src: "/assets/media/marketing-team.jpg",
          alt: "Consultants reviewing professional career profiles",
        }}
        surface="white"
      />

      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h2 className="text-2xl font-bold text-[#071C39] sm:text-3xl">
                Built around how technical hiring managers evaluate candidates.
              </h2>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-700">
                {profileServices.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#1456D9]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <div className="border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-bold text-[#071C39]">Ready to apply directly?</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Explore currently open positions or register your resume in our candidate portal.
                </p>
                <Link
                  href="/careers"
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
                >
                  View active vacancies <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
