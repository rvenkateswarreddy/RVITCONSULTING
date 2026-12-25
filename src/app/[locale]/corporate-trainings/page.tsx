import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Download } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import PageHero from "@/app/components/PageHero";
import ConsultationCTA from "@/app/components/ConsultationCTA";
import { trainingProgramsData } from "@/data/training";

export const metadata = createPageMetadata(
  "Corporate Technology Training",
  "Applied corporate training programs in Generative AI, Cloud & DevOps, Data Science, Power BI, Full Stack Engineering, and Enterprise Platforms.",
  "/corporate-trainings",
);

export default function CorporateTrainingsPage() {
  return (
    <div>
      <PageHero
        context="For Trainees & Engineering Teams"
        title="Practical technology training built around real production workflows."
        description="Equip engineering teams, analysts, and emerging professionals with hands-on capability in Python, Generative AI, Cloud & DevOps, Data Analytics, and Enterprise Platforms."
        primaryCta={{ label: "Explore GenAI & Agentic AI", href: "/generative-ai-training" }}
        secondaryCta={{ label: "Request team training", href: "/contact?service=corporate-trainings" }}
        image={{
          src: "/assets/media/training-seminar.jpg",
          alt: "Technology professionals participating in a corporate training workshop",
        }}
        surface="white"
      />

      {/* Flagship GenAI Program Highlight */}
      <section className="border-b border-slate-200 bg-[#071C39] py-14 text-white">
        <div className="site-container">
          <div className="grid-12 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <p className="text-sm font-medium text-blue-300">Flagship Program</p>
              <h2 className="mt-2 text-3xl font-bold !text-white">
                Python, GenAI &amp; Agentic AI Training (18 Weeks)
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-300">
                Approximately 205 curriculum hours across eight modules and three industry-grade
                capstones using LangChain, LangGraph, and Model Context Protocol (MCP).
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link href="/generative-ai-training" className="btn-light">
                  View full syllabus <ArrowRight size={15} aria-hidden="true" />
                </Link>
                <a
                  href="/assets/training/rv-it-python-genai-agentic-ai-curriculum.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  <Download size={15} aria-hidden="true" />
                  Download curriculum (PDF)
                </a>
              </div>
            </div>
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-800">
                <Image
                  src="/assets/media/gen-ai-training-poster.webp"
                  alt="RV IT Consulting Generative AI Training"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Catalogue */}
      <section className="section-pad bg-[#F1F5F9]">
        <div className="site-container">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold text-[#071C39]">
              Role-based academies and team workshops
            </h2>
          </div>

          <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200 bg-white">
            {trainingProgramsData.map((program) => (
              <article
                key={program.slug}
                className="flex flex-col justify-between gap-4 p-6 md:flex-row md:items-center md:p-7"
              >
                <div className="max-w-2xl">
                  <p className="text-xs font-medium text-slate-500">
                    {program.category} · {program.duration} · {program.format}
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-[#071C39]">
                    <Link
                      href={`/corporate-trainings/${program.slug}`}
                      className="hover:text-[#1456D9]"
                    >
                      {program.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{program.summary}</p>
                </div>
                <Link
                  href={`/corporate-trainings/${program.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
                >
                  Program details <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ConsultationCTA />
    </div>
  );
}
