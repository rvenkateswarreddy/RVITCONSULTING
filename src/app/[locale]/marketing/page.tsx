import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";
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
        title="Clear market positioning for technology and consulting businesses."
        description="We help technology service providers and growing organizations articulate their capabilities, strengthen digital presence, and reach decision-makers across target regions."
        primaryCta={{ label: "Discuss business marketing", href: "/contact?service=marketing-support" }}
        secondaryCta={{ label: "Individual profile services", href: "/profile-services" }}
        image={{
          src: "/assets/media/marketing-presentation.jpg",
          alt: "Business marketing strategy presentation",
        }}
        surface="white"
      />

      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <h2 className="text-2xl font-bold text-[#071C39] sm:text-3xl">
                Turn technical capability into a clear commercial message.
              </h2>
              <ul className="mt-6 space-y-3 text-sm leading-6 text-slate-700">
                {businessCapabilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#1456D9]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Link
                  href="/profile-services"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
                >
                  Looking for individual career profile services?{" "}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <div className="border border-slate-200 bg-white p-6">
                <h3 className="text-sm font-bold text-[#071C39]">Target Regional Markets</h3>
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
