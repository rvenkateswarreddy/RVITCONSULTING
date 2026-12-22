import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import { getTrainingBySlug, trainingProgramsData } from "@/data/training";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";

export function generateStaticParams() {
  return trainingProgramsData.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const program = getTrainingBySlug(slug);
  if (!program) return {};
  return createPageMetadata(
    program.title,
    program.summary,
    `/corporate-trainings/${program.slug}`,
  );
}

export default async function TrainingDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getTrainingBySlug(slug);
  if (!program) notFound();

  return (
    <div>
      <PageHero
        eyebrow={`${program.category} · ${program.duration}`}
        title={program.title}
        description={program.summary}
        primaryCta={{
          label: "Enquire about this program",
          href: "/contact?service=corporate-trainings",
        }}
        secondaryCta={{ label: "All training programs", href: "/corporate-trainings" }}
      />

      <section className="section-pad bg-white">
        <div className="site-container">
          <Link
            href="/corporate-trainings"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to corporate training
          </Link>

          <div className="grid-12 mt-8 items-start">
            <div className="col-span-4 space-y-8 md:col-span-8 lg:col-span-8">
              <div>
                <h2 className="text-2xl font-bold text-[#071C39]">Curriculum Modules</h2>
                <div className="mt-4 space-y-4">
                  {program.syllabus.map((mod, idx) => (
                    <div
                      key={mod.module}
                      className="rounded border border-slate-200 bg-[#F1F5F9] p-5"
                    >
                      <span className="text-xs font-bold uppercase tracking-wider text-[#1456D9]">
                        Module 0{idx + 1}
                      </span>
                      <h3 className="mt-1 text-lg font-bold text-[#071C39]">{mod.module}</h3>
                      <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                        {mod.topics.map((topic) => (
                          <li key={topic} className="flex items-center gap-2">
                            <CheckCircle2
                              size={15}
                              className="shrink-0 text-[#1456D9]"
                              aria-hidden="true"
                            />
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-[#071C39]">Learning Outcomes</h2>
                <ul className="mt-4 space-y-2.5">
                  {program.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5 text-slate-700">
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="col-span-4 space-y-6 md:col-span-8 lg:col-span-4">
              <div className="rounded border border-slate-200 bg-[#F1F5F9] p-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#071C39]">
                  Target Audience
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  {program.audience.map((aud) => (
                    <li key={aud}>• {aud}</li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-600">
                  <strong>Format:</strong> {program.format}
                </p>
              </div>

              <div className="rounded border border-slate-200 bg-[#071C39] p-6 text-white">
                <h3 className="text-lg font-bold !text-white">Schedule a team cohort</h3>
                <p className="mt-2 text-sm text-slate-300">
                  Contact us to customize modules, session timing, and lab environments for your
                  team.
                </p>
                <Link
                  href="/contact?service=corporate-trainings"
                  className="btn-light mt-5 w-full"
                >
                  Request schedule &amp; syllabus <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
