import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";
import ContactForm from "../contact/ContactForm";

export const metadata = createPageMetadata(
  "IT Staffing & Recruitment",
  "Employer-focused IT staffing and technical recruitment across software engineering, cloud, data, AI, and enterprise platforms.",
  "/staffing",
);

const domains = [
  "Java, Python, .NET & Full Stack Engineering",
  "React, Angular, iOS & Android Development",
  "AWS, Azure, GCP & DevOps / SRE",
  "Data Engineering, Power BI, Data Science & GenAI",
  "ServiceNow, Workday & SAS (Clinical / Banking)",
  "QA Automation, Cybersecurity & Production Support",
];

export default function StaffingPage() {
  return (
    <div>
      <PageHero
        eyebrow="For Employers · IT Staffing & Recruitment"
        title="Hire vetted technology specialists aligned to your stack and delivery timeline."
        description="We partner with engineering and HR leaders across the USA, Europe, and India to source, screen, and place contract and permanent technology talent."
        primaryCta={{ label: "Submit a hiring enquiry", href: "#hiring-enquiry" }}
        secondaryCta={{ label: "Candidate? View open roles", href: "/careers" }}
        image={{
          src: "/assets/media/team-collaboration-unbranded.webp",
          alt: "Technology hiring and engineering team collaboration",
        }}
      />

      <section className="section-pad border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <p className="eyebrow">Hiring Domains</p>
              <h2 className="mt-3 text-3xl font-bold text-[#071C39]">
                Technical screening led by practitioners.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Every candidate shortlist is evaluated against real architectural, coding, and
                communication requirements—not keyword matching.
              </p>
              <ul className="mt-6 space-y-2.5">
                {domains.map((domain) => (
                  <li key={domain} className="flex items-start gap-2.5 text-sm text-[#172B4D]">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#1456D9]"
                      aria-hidden="true"
                    />
                    <span>{domain}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded border border-slate-200 bg-[#F1F5F9] p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#071C39]">
                  Are you a job seeker?
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Browse active vacancies or register your resume in our candidate portal.
                </p>
                <Link
                  href="/careers"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-[#1456D9] hover:underline"
                >
                  Go to Careers &amp; Open Roles <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div
              id="hiring-enquiry"
              className="col-span-4 scroll-mt-24 md:col-span-8 lg:col-span-7"
            >
              <div className="rounded border border-slate-200 bg-[#F1F5F9] p-6 md:p-8">
                <h2 className="text-2xl font-bold text-[#071C39]">Employer Hiring Enquiry</h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Tell us about the role, required stack, location, and engagement model.
                </p>
                <div className="mt-6">
                  <Suspense fallback={null}>
                    <ContactForm
                      defaultCategory="Recruitment & Staffing"
                      defaultService="Technology recruitment"
                    />
                  </Suspense>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
