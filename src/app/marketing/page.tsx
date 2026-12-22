import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";
import ConsultationCTA from "../components/ConsultationCTA";
import { globalRegions } from "@/data/site";

export const metadata = createPageMetadata(
  "Business Marketing & Market Positioning",
  "B2B technology positioning, digital presence improvement, and regional market outreach support from RV IT Consulting.",
  "/marketing",
);

const businessCapabilities = [
  "B2B service messaging and value proposition clarity",
  "Website conversion structure and technical SEO alignment",
  "Corporate capability decks and service positioning",
  "Regional market outreach across North America, Europe, India, and Middle East",
  "Lead generation workflow and enquiry routing",
  "Digital presence and campaign execution support",
];

export default function MarketingPage() {
  return (
    <div>
      <PageHero
        eyebrow="Business Marketing"
        title="Clear market positioning for technology and consulting businesses."
        description="We help technology service providers and growing organizations articulate their capabilities, strengthen digital presence, and reach decision-makers across target regions."
        primaryCta={{ label: "Discuss business marketing", href: "/contact?service=marketing-support" }}
        secondaryCta={{ label: "Individual profile services", href: "/profile-services" }}
        image={{
          src: "/assets/media/marketing-presentation.jpg",
          alt: "Business marketing strategy presentation",
        }}
      />

      <section className="section-pad bg-white">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <p className="eyebrow">For Businesses</p>
              <h2 className="mt-3 text-3xl font-bold text-[#071C39]">
                Turn technical capability into a clear commercial message.
              </h2>
              <ul className="mt-6 space-y-3">
                {businessCapabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
                    <CheckCircle2
                      size={17}
                      className="mt-0.5 shrink-0 text-[#1456D9]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/profile-services"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
                >
                  Looking for individual career profile services? <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <div className="rounded border border-slate-200 bg-[#F1F5F9] p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#071C39]">
                  Target Regional Markets
                </h3>
                <dl className="mt-4 divide-y divide-slate-200">
                  {globalRegions.map((item) => (
                    <div key={item.region} className="py-3">
                      <dt className="text-sm font-bold text-[#071C39]">{item.region}</dt>
                      <dd className="mt-0.5 text-xs leading-5 text-slate-600">{item.markets}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
