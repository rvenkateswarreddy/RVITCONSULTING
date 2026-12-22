import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpenCheck, Download } from "lucide-react";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";
import ConsultationCTA from "../components/ConsultationCTA";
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
        eyebrow="For Trainees & Engineering Teams"
        title="Practical technology training built around real production workflows."
        description="Equip engineering teams, analysts, and emerging professionals with hands-on capability in Python, Generative AI, Cloud & DevOps, Data Analytics, and Enterprise Platforms."
        primaryCta={{ label: "Explore GenAI & Agentic AI", href: "/generative-ai-training" }}
        secondaryCta={{ label: "Request team training", href: "/contact?service=corporate-trainings" }}
        image={{
          src: "/assets/media/training-seminar.jpg",
          alt: "Technology professionals participating in a corporate training workshop",
        }}
      />

      {/* Flagship GenAI Program Highlight */}
      <section className="border-b border-slate-200 bg-[#071C39] py-14 text-white">
        <div className="site-container">
          <div className="grid-12 items-center">
            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <p className="eyebrow eyebrow--light">Flagship Program</p>
              <h2 className="mt-3 text-3xl font-bold !text-white">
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
              <div className="relative aspect-[16/10] overflow-hidden rounded border border-white/15 bg-slate-800">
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
      <section className="section-pad bg-white">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="eyebrow">Training Tracks</p>
            <h2 className="mt-3 text-3xl font-bold text-[#071C39]">
              Role-based academies and team workshops.
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {trainingProgramsData.map((program) => (
              <article
                key={program.slug}
                className="flex flex-col justify-between rounded border border-slate-200 bg-[#F1F5F9] p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold uppercase tracking-wider text-[#1456D9]">
                      {program.category}
                    </span>
                    <span className="font-medium text-slate-500">{program.duration}</span>
                  </div>
                  <h3 className="mt-2.5 text-2xl font-bold text-[#071C39]">{program.title}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-slate-600">{program.summary}</p>
                  <p className="mt-4 flex items-center gap-2 text-xs font-semibold text-slate-700">
                    <BookOpenCheck size={15} className="text-[#1456D9]" aria-hidden="true" />
                    {program.format}
                  </p>
                </div>
                <Link
                  href={`/corporate-trainings/${program.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
                >
                  View program details <ArrowRight size={15} aria-hidden="true" />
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
