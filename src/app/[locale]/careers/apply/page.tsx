import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { createPageMetadata } from "@/app/seo";
import { activeVacancies } from "@/data/careers";
import CareerApplicationForm from "@/app/components/CareerApplicationForm";

export const metadata = createPageMetadata(
  "Candidate Application",
  "Submit your resume and application to RV IT Consulting for open technology roles or our specialist talent network.",
  "/careers/apply",
);

export default async function CandidateApplyPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string }>;
}) {
  const { role } = await searchParams;
  const roleOptions = [
    ...activeVacancies.map((v) => `${v.title} (${v.id})`),
    "General Talent Network",
  ];

  const matchedDefault =
    roleOptions.find((opt) => role && opt.toLowerCase().includes(role.toLowerCase())) || "";

  return (
    <section className="section-pad bg-[#F1F5F9]">
      <div className="site-container">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/careers"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1456D9] hover:underline"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to careers
          </Link>

          <div className="mt-6 rounded border border-slate-200 bg-white p-6 shadow-sm md:p-10">
            <p className="text-sm font-medium text-[#1456D9]">Candidate Application</p>
            <h1 className="mt-3 text-3xl font-bold text-[#071C39]">Submit your application</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Upload your resume in PDF, DOC, or DOCX format (up to 5 MB). Our recruitment team
              reviews all submissions and responds to shortlisted candidates.
            </p>
            <div className="mt-8">
              <Suspense fallback={null}>
                <CareerApplicationForm
                  mode="vacancy"
                  defaultRole={matchedDefault}
                  roleOptions={roleOptions}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
