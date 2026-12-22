import Link from "next/link";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";

export const metadata = createPageMetadata(
  "Terms of Service",
  "Terms governing access to and use of the RV IT Consulting website.",
  "/terms-of-service",
);

const sections = [
  [
    "Website use",
    "You may use this website for lawful business and informational purposes. You must not interfere with its operation, attempt unauthorized access, submit malicious content, or use automated methods that place unreasonable load on the service.",
  ],
  [
    "Information, not professional advice",
    "Website content is general information and does not constitute a consulting recommendation, contractual commitment, warranty, or guarantee of a particular result. A consulting engagement begins only under a written agreement signed by the relevant parties.",
  ],
  [
    "Intellectual property",
    "Unless otherwise stated, the website design, copy, branding, and original materials belong to RV IT Consulting or its licensors. You may not reproduce or commercially reuse them without permission.",
  ],
  [
    "Submissions",
    "You are responsible for ensuring that information and files you submit are accurate, lawful, and do not violate another party's rights. Career submissions are considered only for legitimate recruitment purposes and do not guarantee employment or a response.",
  ],
  [
    "Third-party services",
    "The website may rely on or link to third-party services. Those services operate under their own terms and policies, and RV IT Consulting is not responsible for third-party content or availability.",
  ],
  [
    "Availability and liability",
    "We work to keep the website accurate and available but do not promise uninterrupted or error-free operation. To the extent permitted by applicable law, RV IT Consulting is not liable for indirect or consequential loss arising solely from use of this public website.",
  ],
  [
    "Changes",
    "We may update the website and these terms as our services or legal obligations change. The effective date shown on this page identifies the current version.",
  ],
];

export default function TermsPage() {
  return (
    <div>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="Effective June 11, 2026 — Terms governing use of rvit.co.in."
      />
      <section className="section-pad bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl divide-y divide-slate-200">
            {sections.map(([title, body]) => (
              <div key={title} className="py-6 first:pt-0">
                <h2 className="text-xl font-bold text-[#071C39]">{title}</h2>
                <p className="mt-2.5 text-sm leading-7 text-slate-600">{body}</p>
              </div>
            ))}
            <div className="pt-6 text-sm text-slate-600">
              For enquiries, email{" "}
              <a href="mailto:contact@rvit.co.in" className="font-semibold text-[#1456D9] underline">
                contact@rvit.co.in
              </a>{" "}
              or visit{" "}
              <Link href="/contact" className="font-semibold text-[#1456D9] underline">
                contact
              </Link>
              .
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
