import Image from "next/image";
import PageIntro from "../components/PageIntro";
import Link from "next/link";
import { ArrowRight, Check, Globe2 } from "lucide-react";
import { createPageMetadata } from "../seo";

export const metadata = createPageMetadata(
  "About",
  "Learn how RV IT Consulting combines senior technology thinking with practical delivery and lasting capability.",
  "/about",
);

const locationGroups = [
  ["USA", "New York, Los Angeles, San Jose, Chicago, Houston"],
  ["India", "Bangalore, Mumbai, Chennai, Pune"],
  ["Central Asia", "Almaty, Kazakhstan"],
  ["Middle East", "UAE, Egypt, Saudi Arabia, Iran, Iraq, Qatar, Bahrain, Turkey, Kuwait"],
  ["North America", "United States (USA), Canada, Mexico"],
  ["Far East", "Singapore, Hong Kong"],
  [
    "Europe",
    "United Kingdom, France, Germany, Denmark, Netherlands, Portugal, Austria, Luxembourg, Finland",
  ],
  ["Africa", "Nigeria, Ghana, Algeria, South Africa"],
] as const;

export default function AboutPage() {
  return (
    <div className="rv-interior rv-about">
      <PageIntro
        title="People behind"
        emphasis="the technology."
        description="RV IT Consulting brings together engineering, recruitment, project support, and learning to help organizations get things done."
        image="/assets/media/about-workshop.jpg"
        action="Work with us"
        href="/contactus"
        variant="split"
      />

      <section className="editorial-section">
        <div className="site-container grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div data-reveal="left">
            <h2 className="section-title mt-5">Technology only creates value when people can use, operate, and improve it.</h2>
            <div className="mt-8 space-y-5 text-lg leading-8 text-slate-600">
              <p>That is why our work goes beyond implementation. We align technology decisions to business priorities, involve the people closest to the work, and design for a sustainable operating reality.</p>
              <p>Our consultants bring focused expertise without losing sight of the whole system: the product, platform, process, team, and customer experience around it.</p>
            </div>
          </div>
          <div className="media-panel" data-reveal="right">
            <Image src="/assets/media/about-workshop.jpg" alt="Consultants working through ideas in a team workshop" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
            <div className="media-caption"><p className="display-font text-2xl font-semibold">Independent thinking. Shared accountability.</p></div>
          </div>
        </div>
      </section>

      <section className="dark-section py-24 text-white md:py-28">
        <div className="site-container relative">
          <p className="eyebrow !text-cyan-300">What clients can expect from us</p>
          <div className="mt-12 grid gap-px bg-white/20 md:grid-cols-2">
            {[
              ["Clarity before complexity", "We make choices and trade-offs understandable before adding tools or process."],
              ["Experienced people", "Senior practitioners stay engaged with the work and the decisions that shape it."],
              ["Open collaboration", "Your team has visibility into progress, risks, reasoning, and next steps."],
              ["Capability that lasts", "We document, coach, and transfer knowledge so progress continues after we leave."],
            ].map(([title, body]) => <div key={title} className="bg-[#081B33] p-8 md:p-10" data-reveal><Check className="text-cyan-300" aria-hidden /><h3 className="display-font mt-8 text-2xl font-bold">{title}</h3><p className="mt-3 max-w-lg leading-7 text-slate-300">{body}</p></div>)}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="site-container grid gap-8 md:grid-cols-3" data-reveal>
          {[["7+ years", "of focused technology consulting and delivery"], ["Multi-region", "client experience across North America, Europe, the Middle East, Asia, and Africa"], ["End-to-end", "support from strategy and staffing through delivery and training"]].map(([value, label]) => <div key={value} className="border-t-2 border-blue-600 pt-6"><p className="display-font text-4xl font-semibold tracking-[-0.04em] text-[#081B33]">{value}</p><p className="mt-3 max-w-xs leading-6 text-slate-600">{label}</p></div>)}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F8FAFC] py-24 md:py-32">
        <Globe2
          className="pointer-events-none absolute -bottom-28 -right-24 h-[480px] w-[480px] text-blue-950/[0.025] md:h-[640px] md:w-[640px]"
          strokeWidth={0.7}
          aria-hidden
        />
        <div className="site-container relative">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:items-end">
            <div>
              <h2 className="section-title balanced mt-5">Our clients</h2>
            </div>
          </div>

          <article id="anb-group-travel" aria-labelledby="anb-title" className="mt-9 grid scroll-mt-28 items-center gap-8 bg-[#284c3e] p-6 text-white lg:grid-cols-[1.4fr_1fr] lg:p-12">
            <div>
              <h3 id="anb-title" className="text-3xl font-medium tracking-tight lg:text-4xl">ANB Invest Group LLP</h3>
              <p className="mt-2 text-[#d9edb1]">Almaty, Kazakhstan</p>
              <dl className="mt-7 grid gap-5 border-t border-white/25 pt-5 sm:grid-cols-[auto_1fr] sm:gap-10">
                <div>
                  <dt className="text-sm text-[#c8d9ce]">Project</dt>
                  <dd className="mt-1 font-semibold">ANB Group Travel</dd>
                </div>
                <div>
                  <dt className="text-sm text-[#c8d9ce]">Services</dt>
                  <dd className="mt-1 font-semibold">Android and web app development</dd>
                </div>
              </dl>
            </div>
            <div className="flex items-center gap-5 border-t border-white/25 pt-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <Image src="/assets/media/nurzhan-ashirbekov.png" alt="" width={96} height={96} className="size-16 shrink-0 rounded-full object-cover lg:size-24" unoptimized />
              <div>
                <p className="text-lg font-semibold">Mr. Nurzhan Ashirbekov</p>
                <p className="mt-1 text-[#c8d9ce]">Director</p>
              </div>
            </div>
          </article>

          <h3 className="mt-14 mb-6 text-2xl font-medium tracking-tight">Client locations</h3>
          <dl className="overflow-hidden border-y border-slate-300 bg-white/85 shadow-[0_24px_80px_rgba(8,27,51,0.06)] backdrop-blur-sm">
            {locationGroups.map(([region, locations]) => (
              <div
                key={region}
                className="grid gap-3 border-b border-slate-200 px-6 py-7 last:border-b-0 md:grid-cols-[190px_1fr] md:gap-10 md:px-10 md:py-8"
                data-reveal
              >
                <dt className="flex items-center gap-3 font-extrabold text-[#081B33]">
                  <span className="h-2 w-2 rounded-full bg-cyan-500" aria-hidden />
                  {region}
                </dt>
                <dd className="leading-7 text-slate-600">{locations}.</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-blue-600 py-20 text-white">
        <div className="site-container flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="display-font text-4xl font-semibold tracking-[-0.04em]">Bring us the challenge you are trying to untangle.</h2>
          <Link href="/contactus" className="button-light shrink-0">Meet our team <ArrowRight size={18} aria-hidden /></Link>
        </div>
      </section>
    </div>
  );
}
