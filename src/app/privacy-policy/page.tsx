import Link from "next/link";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";

export const metadata = createPageMetadata(
  "Privacy Policy",
  "How RV IT Consulting handles website enquiries, career applications, and technical service data.",
  "/privacy-policy",
);

const sections = [
  [
    "Information we collect",
    "When you contact us, we collect the details you submit, such as your name, work email, phone number, company, service interest, and message. When you submit a career profile, we collect your name, email, area of interest, and resume. Our hosting and security providers may also process basic technical data such as IP address, browser information, timestamps, and request logs.",
  ],
  [
    "How we use information",
    "We use submitted information to respond to enquiries, assess potential engagements, review career profiles, protect the website from abuse, maintain service reliability, and meet legal obligations. We do not sell personal information.",
  ],
  [
    "Service providers",
    "We use carefully selected providers to operate this website and its communications, including Google Firebase and Google Cloud for backend processing and storage, and Zoho Mail for business email. These providers process information only as needed to deliver their services.",
  ],
  [
    "Retention and security",
    "Enquiry and career records are retained only for legitimate business, recruitment, security, and legal needs. Resumes are stored in private cloud storage. Access is restricted to authorized personnel, and data is transmitted using encrypted connections.",
  ],
  [
    "Your choices",
    "You may ask us to access, correct, or delete personal information you submitted, subject to applicable law and legitimate retention requirements. You may also withdraw from recruitment consideration at any time.",
  ],
  [
    "International processing",
    "Our service providers may process data in locations outside your country. Where required, we use provider safeguards and contractual protections appropriate to the transfer.",
  ],
];

export default function PrivacyPolicyPage() {
  return (
    <div>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Effective June 11, 2026 — How RV IT Consulting handles information submitted through rvit.co.in."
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
              Questions may be sent to{" "}
              <a href="mailto:contact@rvit.co.in" className="font-semibold text-[#1456D9] underline">
                contact@rvit.co.in
              </a>{" "}
              or via our{" "}
              <Link href="/contact" className="font-semibold text-[#1456D9] underline">
                contact page
              </Link>
              .
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
