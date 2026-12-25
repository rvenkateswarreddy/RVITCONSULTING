import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Briefcase, CheckCircle2, MapPin } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import { activeVacancies, getVacancyBySlug } from "@/data/careers";
import CareerApplicationForm from "@/app/components/CareerApplicationForm";

export function generateStaticParams() {
  return activeVacancies.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vacancy = getVacancyBySlug(slug);
  if (!vacancy) return {};
  return createPageMetadata(
    `${vacancy.title} — Careers`,
    vacancy.summary,
    `/careers/${vacancy.slug}`,
  );
}

export default async function JobDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vacancy = getVacancyBySlug(slug);
  if (!vacancy) notFound();

  return (
    <div>
      <section className="border-b border-slate-200 bg-[#F1F5F9] py-12 md:py-16">
        <div className="site-container">
          <Link
            href="/careers"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to open roles
          </Link>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-mono font-semibold text-slate-500">{vacancy.id}</span>
            <span className="rounded bg-[#071C39] px-2.5 py-0.5 font-semibold text-white">
              {vacancy.department}
            </span>
            <span className="rounded border border-slate-300 bg-white px-2.5 py-0.5 font-semibold text-[#172B4D]">
              {vacancy.engagementType}
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-bold text-[#071C39] sm:text-4xl">
            {vacancy.title}
          </h1>
          <div className="mt-4 flex flex-wrap gap-5 text-sm text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} className="text-[#1456D9]" aria-hidden="true" />
              {vacancy.location} ({vacancy.workMode})
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase size={15} className="text-[#1456D9]" aria-hidden="true" />
              {vacancy.experience} experience
            </span>
          </div>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 space-y-8 md:col-span-8 lg:col-span-6">
              <div>
                <h2 className="text-xl font-bold text-[#071C39]">Role Overview</h2>
                <p className="mt-2.5 text-base leading-7 text-slate-600">{vacancy.summary}</p>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#071C39]">Key Responsibilities</h2>
                <ul className="mt-3 space-y-2.5">
                  {vacancy.responsibilities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-[#1456D9]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#071C39]">Requirements</h2>
                <ul className="mt-3 space-y-2.5">
                  {vacancy.requirements.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-slate-700">
                      <CheckCircle2
                        size={16}
                        className="mt-1 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-6">
              <div className="rounded border border-slate-200 bg-[#F1F5F9] p-6 md:p-8">
                <h2 className="text-2xl font-bold text-[#071C39]">Apply for this position</h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Submit your resume for <strong>{vacancy.title}</strong> ({vacancy.id}).
                </p>
                <div className="mt-6">
                  <CareerApplicationForm mode="vacancy" defaultRole={`${vacancy.title} (${vacancy.id})`} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
