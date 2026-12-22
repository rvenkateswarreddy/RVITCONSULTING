import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Globe2,
  Users,
} from "lucide-react";
import { createPageMetadata, defaultDescription } from "./seo";
import { servicesData } from "@/data/services";
import { caseStudies } from "@/data/portfolio";
import { industriesData } from "@/data/industries";
import { deliveryMethodology, engagementModels } from "@/data/site";
import { insightsData } from "@/data/insights";
import ContactForm from "./contact/ContactForm";

export const metadata = createPageMetadata(
  "Engineering Technology. Delivering Business Value.",
  defaultDescription,
  "/",
);

export default function HomePage() {
  return (
    <div>
      {/* 1. Business-oriented Split Hero */}
      <section className="border-b border-slate-200 bg-white">
        <div className="site-container py-12 md:py-16 lg:py-20">
          <div className="grid-12 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <p className="eyebrow hero-stagger-1">Enterprise Technology Consulting &amp; Talent</p>
              <h1 className="hero-stagger-2 mt-4 text-4xl font-bold leading-[1.1] text-[#071C39] sm:text-5xl lg:text-[3.35rem]">
                Engineering technology. Delivering business value.
              </h1>
              <p className="hero-stagger-3 mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">
                We design, build and support digital platforms while connecting businesses with the
                technology talent they need.
              </p>
              <div className="hero-stagger-4 mt-8 flex flex-wrap gap-4">
                <Link href="/contact" className="btn-primary">
                  Discuss your project
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/portfolio" className="btn-secondary">
                  Explore our work
                </Link>
              </div>
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
                <div>
                  <p className="display-font text-xl font-bold text-[#071C39]">7+ years</p>
                  <p className="mt-0.5 text-xs text-slate-600">Consulting &amp; delivery</p>
                </div>
                <div>
                  <p className="display-font text-xl font-bold text-[#071C39]">Multi-region</p>
                  <p className="mt-0.5 text-xs text-slate-600">USA, Europe, India &amp; APAC</p>
                </div>
                <div>
                  <p className="display-font text-xl font-bold text-[#071C39]">End-to-end</p>
                  <p className="mt-0.5 text-xs text-slate-600">Engineering, support &amp; talent</p>
                </div>
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <div className="relative aspect-[16/11] overflow-hidden rounded border border-slate-200 bg-[#F1F5F9] shadow-sm">
                <Image
                  src="/assets/brand/consulting-team-hero.png"
                  alt="RV IT Consulting technology and engineering team collaborating"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="section-pad border-b border-slate-200 bg-[#F1F5F9]">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5" data-reveal>
              <p className="eyebrow">Who we are</p>
              <h2 className="mt-3 text-3xl font-bold text-[#071C39] sm:text-4xl">
                Practical engineering paired with accountable delivery.
              </h2>
            </div>
            <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-7" data-reveal>
              <p className="text-base leading-7 text-slate-700 sm:text-lg">
                RV IT Consulting partners with enterprises and growth-stage businesses to modernize
                software systems, strengthen cloud and data foundations, and scale technical teams
                across North America, Europe, India, and the Middle East.
              </p>
              <p className="text-base leading-7 text-slate-600">
                Whether you need a dedicated engineering squad, focused project support, or vetted
                specialists for your internal organization, we align technical execution directly
                to your business priorities.
              </p>
              <div className="pt-2 flex flex-wrap gap-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
                >
                  About RV IT Consulting <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href="/leadership"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#071C39] hover:text-[#1456D9]"
                >
                  Leadership &amp; governance <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Technology Capabilities */}
      <section className="section-pad border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Technology Capabilities</p>
              <h2 className="mt-3 text-3xl font-bold text-[#071C39] sm:text-4xl">
                Core engineering and platform services.
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
            >
              View all services <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded border border-slate-200 bg-slate-200 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((service, index) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between bg-white p-7 transition-colors hover:bg-[#F1F5F9]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-wider text-slate-400">
                      0{index + 1}
                    </span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1456D9]">
                      {service.category}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-[#071C39] group-hover:text-[#1456D9]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">{service.tagline}</p>
                </div>
                <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#071C39] group-hover:text-[#1456D9]">
                  Explore capability <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Projects */}
      <section className="section-pad border-b border-slate-200 bg-[#F1F5F9]">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Selected Work</p>
              <h2 className="mt-3 text-3xl font-bold text-[#071C39] sm:text-4xl">
                Featured client engagements.
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
            >
              Explore all case studies <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {caseStudies.map((study) => (
              <article
                key={study.slug}
                className="flex flex-col overflow-hidden rounded border border-slate-200 bg-white shadow-sm"
                data-reveal
              >
                <div className="media-hover-zoom relative aspect-[16/9] bg-slate-100">
                  <Image
                    src={study.heroImage}
                    alt={`${study.title} — ${study.imageType}`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <span className="absolute bottom-3 left-3 rounded bg-[#071C39]/85 px-2.5 py-1 text-[11px] font-medium text-white">
                    {study.imageType}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1456D9]">
                        {study.sector}
                      </span>
                      <span className="text-xs font-medium text-slate-500">{study.client}</span>
                    </div>
                    <h3 className="mt-2 text-2xl font-bold text-[#071C39]">{study.title}</h3>
                    <p className="mt-3 text-sm leading-6 text-slate-600">{study.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {study.servicesProvided.map((svc) => (
                        <span
                          key={svc}
                          className="rounded border border-slate-200 bg-[#F1F5F9] px-2.5 py-1 text-xs font-medium text-[#172B4D]"
                        >
                          {svc}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Link
                    href={`/portfolio/${study.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
                  >
                    Read case study <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Industries */}
      <section className="section-pad border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Industries</p>
              <h2 className="mt-3 text-3xl font-bold text-[#071C39] sm:text-4xl">
                Domain-aware engineering across regulated and commercial sectors.
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
            >
              All industries <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industriesData.map((industry) => (
              <Link
                key={industry.slug}
                href={`/industries/${industry.slug}`}
                className="group overflow-hidden rounded border border-slate-200 bg-white transition-shadow hover:shadow-md"
              >
                <div className="media-hover-zoom relative aspect-[16/10] bg-slate-100">
                  <Image
                    src={industry.image}
                    alt={industry.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="p-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#1456D9]">
                    {industry.label}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#071C39] group-hover:text-[#1456D9]">
                    {industry.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{industry.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Technology Staffing & Recruitment */}
      <section className="section-pad border-b border-slate-200 bg-[#071C39] text-white">
        <div className="site-container">
          <div className="grid-12 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-6" data-reveal>
              <p className="eyebrow eyebrow--light">Technology Staffing &amp; Recruitment</p>
              <h2 className="mt-3 text-3xl font-bold !text-white sm:text-4xl">
                Connecting enterprises with vetted engineering and platform specialists.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-300">
                Separate, purpose-built pathways for organizations scaling technical teams and for
                engineers exploring active opportunities across the USA, Europe, and India.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded border border-white/15 bg-white/5 p-5">
                  <Building2 size={20} className="text-blue-300" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-bold !text-white">For Employers</h3>
                  <p className="mt-1.5 text-sm text-slate-300">
                    Contract, permanent, and dedicated team hiring across engineering, data, and
                    cloud.
                  </p>
                  <Link
                    href="/staffing"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-300 hover:text-white"
                  >
                    Hire technology talent <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>

                <div className="rounded border border-white/15 bg-white/5 p-5">
                  <Users size={20} className="text-blue-300" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-bold !text-white">For Candidates</h3>
                  <p className="mt-1.5 text-sm text-slate-300">
                    Search active vacancies or register your profile for upcoming consulting roles.
                  </p>
                  <Link
                    href="/careers"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-300 hover:text-white"
                  >
                    Explore open roles <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded border border-white/15 bg-slate-800">
                <Image
                  src="/assets/media/team-collaboration-unbranded.webp"
                  alt="Technology specialists collaborating on a client engagement"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Flexible Engagement Models */}
      <section className="section-pad border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="eyebrow">Engagement Models</p>
            <h2 className="mt-3 text-3xl font-bold text-[#071C39] sm:text-4xl">
              Commercial models structured around your delivery horizon.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {engagementModels.map((model) => (
              <div
                key={model.title}
                className="flex flex-col justify-between rounded border border-slate-200 bg-[#F1F5F9] p-6"
                data-reveal
              >
                <div>
                  <span className="inline-block rounded bg-[#071C39] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {model.scope}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#071C39]">{model.title}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">{model.description}</p>
                </div>
                <p className="mt-5 border-t border-slate-200 pt-3 text-xs font-medium text-slate-700">
                  <strong className="text-[#071C39]">Best fit:</strong> {model.fit}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-6">
            <Link
              href="/project-support"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
            >
              Compare project support coverage (4h / 8h) <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/dedicated-teams"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#071C39] hover:text-[#1456D9]"
            >
              Explore dedicated engineering teams <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. Delivery Methodology */}
      <section className="section-pad border-b border-slate-200 bg-[#F1F5F9]">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="eyebrow">Delivery Methodology</p>
            <h2 className="mt-3 text-3xl font-bold text-[#071C39] sm:text-4xl">
              Transparent execution from discovery to handover.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {deliveryMethodology.map((item) => (
              <div
                key={item.step}
                className="rounded border border-slate-200 bg-white p-6"
                data-reveal
              >
                <span className="display-font text-2xl font-bold text-[#1456D9]">{item.step}</span>
                <h3 className="mt-3 text-lg font-bold text-[#071C39]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Corporate Learning */}
      <section className="section-pad border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="grid-12 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded border border-slate-200 bg-slate-100">
                <Image
                  src="/assets/media/gen-ai-training-poster.webp"
                  alt="RV IT Consulting Generative AI and Corporate Training"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-7" data-reveal>
              <p className="eyebrow">Corporate Learning</p>
              <h2 className="mt-3 text-3xl font-bold text-[#071C39] sm:text-4xl">
                Applied engineering, cloud, and Generative AI training for teams.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Practical, hands-on capability building across Python, GenAI &amp; Agentic AI
                (LangChain, LangGraph, MCP), Cloud &amp; DevOps, Data Science, Power BI, and
                Enterprise Platforms.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link href="/generative-ai-training" className="btn-primary">
                  Explore GenAI &amp; Agentic AI program <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/corporate-trainings" className="btn-secondary">
                  All training programs
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Technical Insights */}
      <section className="section-pad border-b border-slate-200 bg-[#F1F5F9]">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Technical Insights</p>
              <h2 className="mt-3 text-3xl font-bold text-[#071C39] sm:text-4xl">
                Engineering perspectives from practice.
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
            >
              All insights <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {insightsData.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col justify-between rounded border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-bold uppercase tracking-wider text-[#1456D9]">
                      {article.category}
                    </span>
                    <span>{article.readTime}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-[#071C39]">{article.title}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">{article.summary}</p>
                </div>
                <Link
                  href={`/insights/${article.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
                >
                  Read article <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Verified Client & Global Presence */}
      <section className="section-pad border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <p className="eyebrow">Verified Client Record</p>
              <h2 className="mt-3 text-2xl font-bold text-[#071C39] sm:text-3xl">
                Trusted delivery across international markets.
              </h2>
              <div className="mt-6 rounded border border-slate-200 bg-[#071C39] p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
                  Featured Client Engagement
                </p>
                <p className="mt-2 text-xl font-bold !text-white">ANB Invest Group LLP</p>
                <p className="mt-1 text-sm text-slate-300">
                  Project: ANB Group Travel — Android and web application development.
                </p>
                <Link
                  href="/portfolio/anb-group-travel"
                  className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-blue-300 hover:text-white"
                >
                  View case study <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                <Globe2 size={15} className="text-[#1456D9]" aria-hidden="true" />
                International Delivery Reach
              </div>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Serving technology consulting, staffing, and training clients across{" "}
                <strong className="text-[#071C39]">North America</strong>,{" "}
                <strong className="text-[#071C39]">Europe</strong>,{" "}
                <strong className="text-[#071C39]">India</strong>,{" "}
                <strong className="text-[#071C39]">the Middle East</strong>, and{" "}
                <strong className="text-[#071C39]">Asia Pacific</strong>.
              </p>
              <Link
                href="/about"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
              >
                View regional coverage &amp; company profile <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 12. Consultation Enquiry */}
      <section id="consultation" className="section-pad bg-[#F1F5F9]">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <p className="eyebrow">Consultation Enquiry</p>
              <h2 className="mt-3 text-3xl font-bold text-[#071C39] sm:text-4xl">
                Discuss your project, staffing, or training requirements.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Share enough context for our consulting or recruitment leads to prepare a focused
                first conversation.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-[#172B4D]">
                {[
                  "Response within one business day",
                  "Direct routing to engineering, staffing, or training leads",
                  "Clear scope, timeline, and engagement recommendations",
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <CheckCircle2 size={16} className="shrink-0 text-[#1456D9]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <div className="rounded border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <Suspense fallback={null}>
                  <ContactForm />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
