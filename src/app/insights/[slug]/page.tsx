import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import { getInsightBySlug, insightsData } from "@/data/insights";
import ConsultationCTA from "@/app/components/ConsultationCTA";

export function generateStaticParams() {
  return insightsData.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};
  return createPageMetadata(article.title, article.summary, `/insights/${article.slug}`);
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  return (
    <div>
      <article className="section-pad bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl">
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
            >
              <ArrowLeft size={15} aria-hidden="true" />
              Back to insights
            </Link>

            <div className="mt-6 flex items-center gap-3 text-xs text-slate-500">
              <span className="font-bold uppercase tracking-wider text-[#1456D9]">
                {article.category}
              </span>
              <span>•</span>
              <span>{article.publishedDate}</span>
              <span>•</span>
              <span>{article.readTime}</span>
            </div>

            <h1 className="mt-3 text-3xl font-bold leading-tight text-[#071C39] sm:text-4xl">
              {article.title}
            </h1>
            <p className="mt-4 text-lg leading-7 text-slate-600">{article.summary}</p>

            <div className="mt-10 space-y-8 border-t border-slate-200 pt-8">
              {article.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="text-2xl font-bold text-[#071C39]">{section.heading}</h2>
                  <div className="mt-3 space-y-4 text-base leading-7 text-slate-700">
                    {section.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </article>
      <ConsultationCTA />
    </div>
  );
}
