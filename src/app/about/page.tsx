import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";
import ConsultationCTA from "../components/ConsultationCTA";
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
        eyebrow="About Company"
        title="Technology creates value when teams can build, operate, and evolve it."
        description="RV IT Consulting brings together software engineering, cloud & data consulting, project support, IT staffing, and corporate learning for international clients."
        primaryCta={{ label: "Discuss your project", href: "/contact" }}
        secondaryCta={{ label: "Leadership & governance", href: "/leadership" }}
        image={{
          src: "/assets/media/about-workshop.jpg",
          alt: "RV IT Consulting team collaborating in an architecture workshop",
        }}
      />

      <section className="section-pad border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              ["7+ years", "Focused technology consulting, engineering delivery, and staffing"],
              ["Multi-region", "Client experience across North America, Europe, India, Middle East, and APAC"],
              ["End-to-end", "Support from architecture and staffing through delivery and team enablement"],
            ].map(([stat, desc]) => (
              <div key={stat} className="border-t-2 border-[#1456D9] pt-5">
                <p className="display-font text-3xl font-bold text-[#071C39]">{stat}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {[
              ["Clarity before complexity", "We make architectural choices and trade-offs explicit before adding tools or process."],
              ["Senior practitioner involvement", "Experienced engineers and consultants stay directly engaged with delivery."],
              ["Transparent collaboration", "Your stakeholders have clear visibility into progress, risks, and next milestones."],
              ["Capability that endures", "We document systems, coach internal staff, and transfer operational ownership cleanly."],
            ].map(([title, body]) => (
              <div key={title} className="rounded border border-slate-200 bg-[#F1F5F9] p-6">
                <CheckCircle2 size={18} className="text-[#1456D9]" aria-hidden="true" />
                <h2 className="mt-3 text-lg font-bold text-[#071C39]">{title}</h2>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <p className="eyebrow">Featured Client Record</p>
              <h2 className="mt-3 text-3xl font-bold text-[#071C39]">ANB Invest Group LLP</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Project: <strong>ANB Group Travel</strong> — Android and web application
                development delivered by RV IT Consulting.
              </p>
              <Link
                href="/portfolio/anb-group-travel"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
              >
                Read case study <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#071C39]">
                Client Locations &amp; Delivery Reach
              </h3>
              <dl className="mt-3 divide-y divide-slate-200 rounded border border-slate-200 bg-white">
                {globalRegions.map((item) => (
                  <div
                    key={item.region}
                    className="grid gap-1 px-5 py-3.5 sm:grid-cols-[170px_1fr] sm:gap-4"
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
