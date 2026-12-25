import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";
import { globalRegions } from "@/data/site";

export const metadata = createPageMetadata(
  "About RV IT Consulting",
  "Learn how RV IT Consulting combines enterprise software engineering, project support, technology staffing, and corporate learning.",
  "/about",
);

export default function AboutPage() {
  return (
    <div>
      <PageHero
        title="Engineering, staffing, and training built around practical delivery."
        description="RV IT Consulting helps organizations build and support software platforms, scale technical teams, and train engineers in modern cloud, data, and AI practices."
        primaryCta={{ label: "Discuss your project", href: "/contact" }}
        secondaryCta={{ label: "Leadership & governance", href: "/leadership" }}
        image={{
          src: "/assets/media/about-workshop.jpg",
          alt: "RV IT Consulting team collaborating in an architecture workshop",
        }}
        surface="white"
      />

      <section className="section-pad border-b border-slate-200 bg-[#F1F5F9]">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <h2 className="text-2xl font-bold text-[#071C39] sm:text-3xl">
                How we work with clients
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Technology only creates value when internal teams can operate, maintain, and extend
                it after launch. We keep architecture straightforward, documentation thorough, and
                communication direct.
              </p>
            </div>

            <div className="col-span-4 divide-y divide-slate-200 border-y border-slate-200 bg-white md:col-span-8 lg:col-span-7">
              {[
                [
                  "Clarity before complexity",
                  "We evaluate architectural trade-offs and existing system constraints before adding new tools or layers.",
                ],
                [
                  "Practitioner involvement",
                  "Senior engineers and consultants stay directly engaged with delivery rather than handing work off.",
                ],
                [
                  "Transparent collaboration",
                  "Stakeholders have clear visibility into sprint progress, risks, and upcoming milestones.",
                ],
                [
                  "Clean handover",
                  "We document codebases, runbooks, and infrastructure so your internal teams retain full control.",
                ],
              ].map(([title, body]) => (
                <div key={title} className="p-6">
                  <h3 className="text-lg font-bold text-[#071C39]">{title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-600">{body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <p className="text-sm font-medium text-slate-500">Featured client</p>
              <h2 className="mt-1 text-3xl font-bold text-[#071C39]">ANB Invest Group LLP</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Project: <strong>ANB Group Travel</strong> — Android and web application
                development delivered by RV IT Consulting.
              </p>
              <Link
                href="/portfolio/anb-group-travel"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
              >
                Read case study <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h3 className="text-sm font-bold text-[#071C39]">
                Client Locations &amp; Delivery Reach
              </h3>
              <dl className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                {globalRegions.map((item) => (
                  <div
                    key={item.region}
                    className="grid gap-1 py-3.5 sm:grid-cols-[170px_1fr] sm:gap-4"
                  >
                    <dt className="text-sm font-bold text-[#071C39]">{item.region}</dt>
                    <dd className="text-sm text-slate-600">{item.markets}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
