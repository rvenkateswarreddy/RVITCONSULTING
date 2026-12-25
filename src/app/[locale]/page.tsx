import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { createPageMetadata, defaultDescription } from "@/app/seo";
import { servicesData } from "@/data/services";
import { caseStudies } from "@/data/portfolio";
import { industriesData } from "@/data/industries";
import { deliveryMethodology, engagementModels } from "@/data/site";
import { insightsData } from "@/data/insights";
import { buildAnbPartnerUrl } from "@/lib/anb-partner";
import ContactForm from "@/app/[locale]/contact/ContactForm";
import { defaultLocale, isValidLocale, localizePath } from "@/i18n/config";
import { getMessages } from "@/i18n/getMessages";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale = isValidLocale(raw) ? raw : defaultLocale;
  const msg = getMessages(locale);
  return createPageMetadata(msg.hero.title, defaultDescription, "/", undefined, locale);
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  const locale = isValidLocale(raw) ? raw : defaultLocale;
  const msg = getMessages(locale);
  const l = (path: string) => localizePath(path, locale);
  return (
    <div>
      {/* 1. Full-Bleed Enterprise Overlay Hero */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#071C39] text-white">
        <Image
          src="/assets/brand/consulting-team-hero.png"
          alt="RV IT Consulting engineers and consultants working together"
          fill
          priority
          className="hero-bg-settle object-cover object-center"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#071C39]/95 via-[#071C39]/82 to-[#071C39]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#071C39]/75 via-transparent to-transparent"
          aria-hidden="true"
        />

        <div className="site-container relative z-10 py-16 md:py-24 lg:py-28">
          <div className="max-w-3xl">
            <h1 className="hero-enter-1 text-4xl font-bold leading-[1.1] !text-white sm:text-5xl lg:text-[3.5rem]">
              {msg.hero.title}
            </h1>
            <p className="hero-enter-2 mt-6 max-w-2xl text-base leading-7 text-slate-200 sm:text-lg">
              {msg.hero.description}
            </p>
            <div className="hero-enter-3 mt-8 flex flex-wrap gap-4">
              <Link href={l("/contact")} className="btn-primary">
                {msg.hero.primaryCta}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                href={l("/portfolio")}
                className="inline-flex items-center justify-center gap-2 rounded border border-white/35 bg-white/10 px-6 py-3.5 text-[15px] font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                {msg.hero.secondaryCta}
              </Link>
            </div>
            <div className="hero-enter-4 mt-12 border-t border-white/20 pt-5">
              <p className="text-xs font-medium text-blue-200">
                {msg.hero.marketsLabel}
              </p>
              <Link
                href={l("/staffing")}
                className="mt-1.5 inline-block text-lg font-bold tracking-wide text-white transition-colors hover:text-blue-200 sm:text-xl"
              >
                USA &nbsp;·&nbsp; Finland &nbsp;·&nbsp; Luxembourg &nbsp;·&nbsp; Canada &nbsp;·&nbsp; Scotland
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are — Asymmetrical Editorial Statement */}
      <section className="section-pad border-b border-slate-200 bg-[#F1F5F9]">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <h2 className="text-2xl font-bold leading-snug text-[#071C39] sm:text-3xl">
                Software delivery, project support, and technical hiring under one roof.
              </h2>
            </div>
            <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-7">
              <p className="text-base leading-7 text-slate-700 sm:text-lg">
                RV IT Consulting works with organizations across the{" "}
                <strong className="font-semibold text-[#071C39]">USA</strong>,{" "}
                <strong className="font-semibold text-[#071C39]">Finland</strong>,{" "}
                <strong className="font-semibold text-[#071C39]">Luxembourg</strong>,{" "}
                <strong className="font-semibold text-[#071C39]">Canada</strong>, and{" "}
                <strong className="font-semibold text-[#071C39]">Scotland</strong>—as well as
                India and the wider European and Middle Eastern markets—to build web and mobile
                applications, modernize cloud and data systems, and deliver specialized USA IT
                staffing.
              </p>
              <p className="text-base leading-7 text-slate-600">
                Clients engage us directly through scoped software projects, daily 4-hour or
                8-hour technical support, dedicated engineering squads, or targeted technology
                recruitment.
              </p>
              <div className="flex flex-wrap gap-6 pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
                >
                  About RV IT Consulting <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <Link
                  href="/leadership"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#071C39] hover:text-[#1456D9]"
                >
                  Leadership &amp; governance <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Technology Capabilities — Balanced Sticky Split + 2-Column Index */}
      <section className="section-pad border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-4 lg:sticky lg:top-28">
              <h2 className="text-3xl font-bold text-[#071C39]">What we build and support</h2>
              <p className="mt-3 text-base leading-7 text-slate-600">
                Focused engineering practices covering application development, cloud
                infrastructure, data platforms, and enterprise systems.
              </p>
              <Link
                href="/services"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
              >
                Explore all services <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <div className="mt-8 hidden overflow-hidden bg-slate-100 lg:block">
                <div className="relative aspect-[4/3]">
                  <Image
                    src="/assets/media/services-developers.jpg"
                    alt="Software engineers collaborating on architecture and code"
                    fill
                    className="object-cover"
                    sizes="33vw"
                  />
                </div>
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-8">
              <div className="grid border-t border-l border-slate-200 sm:grid-cols-2">
                {servicesData.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/services/${service.slug}`}
                    className="group flex flex-col justify-between border-r border-b border-slate-200 bg-white p-6 transition-colors hover:bg-[#F1F5F9]"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <h3 className="text-lg font-bold text-[#071C39] group-hover:text-[#1456D9]">
                          {service.title}
                        </h3>
                        <ArrowUpRight
                          size={16}
                          className="mt-1 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1456D9]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="mt-2 text-sm leading-6 text-slate-600">{service.tagline}</p>
                    </div>
                    <p className="mt-4 text-xs font-medium text-slate-500">
                      {service.technologies.slice(0, 4).join(" · ")}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Client Work */}
      <section className="section-pad border-b border-slate-200 bg-[#F1F5F9]">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-bold text-[#071C39]">Selected client work</h2>
              <p className="mt-2 max-w-2xl text-base text-slate-600">
                Live web and mobile platforms engineered for travel and hospitality operations.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
            >
              View case studies <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 space-y-12">
            {caseStudies.map((study) => (
              <article key={study.slug} className="grid-12 items-center">
                <div className="col-span-4 md:col-span-8 lg:col-span-7">
                  <Link
                    href={`/portfolio/${study.slug}`}
                    className="media-hover-zoom relative block aspect-[16/10] overflow-hidden border border-slate-200 bg-white"
                  >
                    <Image
                      src={study.heroImage}
                      alt={`${study.title} live platform`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </Link>
                </div>
                <div className="col-span-4 md:col-span-8 lg:col-span-5">
                  <p className="text-xs font-medium text-slate-500">
                    {study.client} · {study.sector}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-bold text-[#071C39] sm:text-3xl">
                    <Link href={`/portfolio/${study.slug}`} className="hover:text-[#1456D9]">
                      {study.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-base leading-7 text-slate-600">{study.summary}</p>
                  <p className="mt-3 text-xs text-slate-500">
                    {study.servicesProvided.join(" · ")}
                  </p>
                  <Link
                    href={`/portfolio/${study.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
                  >
                    Read case study <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 grid-12 items-center border-t border-slate-300 pt-10">
            <div className="col-span-4 md:col-span-4 lg:col-span-4">
              <div className="relative aspect-[16/10] overflow-hidden border border-slate-200 bg-[#071C39]">
                <Image
                  src="/assets/media/flight-booking-launch.jpg"
                  alt="International airport terminal and commercial aircraft"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
              </div>
            </div>
            <div className="col-span-4 md:col-span-4 lg:col-span-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#1456D9]">
                Official Travel Partner · ANB Group Travel
              </p>
              <h3 className="mt-1.5 text-2xl font-bold text-[#071C39]">
                Flight Booking Services
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                Book international flights online through our partner platform ANB Group Travel—
                built for fast route search, multi-currency fare comparison, seat &amp; baggage
                selection, and instant e-tickets.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-5">
                <a
                  href={buildAnbPartnerUrl("homepage_banner", { campaign: "homepage_flight_promo" })}
                  target="_blank"
                  rel="noopener sponsored"
                  className="btn-primary !py-2.5 !px-4 !text-sm"
                >
                  Book Flights Now <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <Link
                  href="/flight-bookings"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
                >
                  Explore Flight Bookings <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Industries */}
      <section className="section-pad border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="text-3xl font-bold text-[#071C39]">Industries we serve</h2>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
            >
              Explore industries <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {industriesData.map((industry) => (
              <Link key={industry.slug} href={`/industries/${industry.slug}`} className="group block">
                <div className="media-hover-zoom relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <Image
                    src={industry.image}
                    alt={industry.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#071C39] group-hover:text-[#1456D9]">
                  {industry.title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-600">{industry.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Staffing, Dedicated Teams & Project Support */}
      <section className="section-pad bg-[#071C39] text-white">
        <div className="site-container">
          <div className="grid-12 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <h2 className="text-3xl font-bold !text-white sm:text-4xl">
                USA IT staffing, dedicated teams, and daily project support.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-300">
                We connect employers in the USA, Finland, Luxembourg, Canada, and Scotland with
                vetted software, cloud, data, and enterprise platform engineers—alongside embedded
                squads and structured 4-hour or 8-hour project support.
              </p>

              <div className="mt-6 border-t border-white/15 pt-5">
                <p className="text-xs font-medium text-blue-300">Primary Staffing &amp; Delivery Markets</p>
                <p className="mt-1.5 text-sm font-semibold tracking-wide text-white">
                  USA &nbsp;·&nbsp; Finland &nbsp;·&nbsp; Luxembourg &nbsp;·&nbsp; Canada &nbsp;·&nbsp; Scotland
                </p>
              </div>

              <div className="mt-6 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-2">
                <div>
                  <h3 className="text-base font-bold !text-white">For Employers</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-300">
                    USA IT staffing, international contract &amp; permanent hiring, dedicated teams,
                    and project support.
                  </p>
                  <div className="mt-3 flex flex-wrap gap-4">
                    <Link
                      href="/staffing"
                      className="text-sm font-semibold text-blue-300 hover:text-white"
                    >
                      Hire talent →
                    </Link>
                    <Link
                      href="/project-support"
                      className="text-sm font-semibold text-blue-300 hover:text-white"
                    >
                      Support models →
                    </Link>
                  </div>
                </div>

                <div>
                  <h3 className="text-base font-bold !text-white">For Candidates</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-300">
                    Browse currently open positions or register your resume for upcoming roles.
                  </p>
                  <Link
                    href="/careers"
                    className="mt-3 inline-block text-sm font-semibold text-blue-300 hover:text-white"
                  >
                    View open roles →
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-800">
                <Image
                  src="/assets/media/team-collaboration-unbranded.webp"
                  alt="Software engineers collaborating on client delivery"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>

          {/* Engagement Models Strip */}
          <div className="mt-14 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-2 lg:grid-cols-4">
            {engagementModels.map((model) => (
              <div key={model.title}>
                <p className="text-xs font-medium text-blue-300">{model.scope}</p>
                <h3 className="mt-1.5 text-lg font-bold !text-white">{model.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">{model.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. How We Deliver + Corporate Training */}
      <section className="section-pad border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <h2 className="text-2xl font-bold text-[#071C39] sm:text-3xl">
                How engagements run
              </h2>
              <div className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
                {deliveryMethodology.map((item) => (
                  <div key={item.step} className="grid gap-2 py-4 sm:grid-cols-[44px_1fr]">
                    <span className="text-sm font-bold text-[#1456D9]">{item.step}</span>
                    <div>
                      <h3 className="text-base font-bold text-[#071C39]">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-600">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <div className="bg-[#F1F5F9] p-7 md:p-9">
                <div className="relative aspect-[16/9] overflow-hidden bg-slate-200">
                  <Image
                    src="/assets/media/gen-ai-training-poster.webp"
                    alt="RV IT Consulting Generative AI and Corporate Training"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                  />
                </div>
                <h2 className="mt-6 text-2xl font-bold text-[#071C39]">
                  Corporate training &amp; Generative AI enablement
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  Hands-on team academies and an 18-week Python, GenAI &amp; Agentic AI program
                  covering LangChain, LangGraph, and MCP, alongside Cloud, DevOps, and Power BI.
                </p>
                <div className="mt-6 flex flex-wrap gap-4">
                  <Link href="/generative-ai-training" className="btn-primary !py-2.5 !px-4 !text-sm">
                    GenAI &amp; Agentic AI program
                  </Link>
                  <Link href="/corporate-trainings" className="btn-secondary !py-2.5 !px-4 !text-sm">
                    All training tracks
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Technical Insights */}
      <section className="section-pad border-b border-slate-200 bg-[#F1F5F9]">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="text-3xl font-bold text-[#071C39]">Technical insights</h2>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
            >
              All articles <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {insightsData.map((article) => (
              <article key={article.slug} className="border-t border-slate-300 pt-5">
                <p className="text-xs font-medium text-slate-500">
                  {article.category} · {article.readTime}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#071C39]">
                  <Link href={`/insights/${article.slug}`} className="hover:text-[#1456D9]">
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{article.summary}</p>
                <Link
                  href={`/insights/${article.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
                >
                  Read article <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Consultation Enquiry */}
      <section id="consultation" className="section-pad bg-white">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <h2 className="text-3xl font-bold text-[#071C39]">Start a conversation</h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Tell us about your project, staffing need, or training goals. Enquiries go directly
                to our consulting and recruitment team at{" "}
                <a href="mailto:contact@rvit.co.in" className="font-semibold text-[#1456D9] underline">
                  contact@rvit.co.in
                </a>
                , and we respond within one business day.
              </p>
              <div className="mt-8 border-t border-slate-200 pt-6">
                <p className="text-xs font-semibold text-slate-500">Featured client</p>
                <p className="mt-1 text-base font-bold text-[#071C39]">ANB Invest Group LLP</p>
                <p className="mt-0.5 text-sm text-slate-600">
                  ANB Group Travel — Android and web application development.{" "}
                  <a
                    href={buildAnbPartnerUrl("homepage_featured_client", { campaign: "anb_featured_client" })}
                    target="_blank"
                    rel="noopener sponsored"
                    className="font-semibold text-[#1456D9] hover:underline"
                  >
                    Visit platform
                  </a>
                </p>
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <div className="border border-slate-200 bg-[#F1F5F9] p-6 md:p-8">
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
