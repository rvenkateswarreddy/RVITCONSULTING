"use client";

import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import BrandLogo from "./BrandLogo";
import { useLanguage } from "./LanguageProvider";
import { localizePath } from "@/i18n/config";
import { getMessages } from "@/i18n/getMessages";

const columns = [
  {
    heading: "Technology Consulting",
    links: [
      { label: "Services Overview", href: "/services" },
      { label: "Software Engineering", href: "/services/software-engineering" },
      { label: "Web & Mobile Development", href: "/services/web-development" },
      { label: "Cloud & DevOps", href: "/services/cloud-engineering" },
      { label: "Data & Generative AI", href: "/services/data-engineering-and-analytics" },
      { label: "Security & Resilience", href: "/services/security-and-resilience" },
    ],
  },
  {
    heading: "Talent, Support & Learning",
    links: [
      { label: "Project Support", href: "/project-support" },
      { label: "Dedicated Engineering Teams", href: "/dedicated-teams" },
      { label: "IT Staffing & Recruitment", href: "/staffing" },
      { label: "Careers & Open Roles", href: "/careers" },
      { label: "Corporate Training", href: "/corporate-trainings" },
      { label: "GenAI & Agentic AI Program", href: "/generative-ai-training" },
    ],
  },
  {
    heading: "Company & Work",
    links: [
      { label: "Portfolio & Case Studies", href: "/portfolio" },
      { label: "Industries", href: "/industries" },
      { label: "Business Marketing", href: "/marketing" },
      { label: "Profile Services", href: "/profile-services" },
      { label: "About RV IT", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Technical Insights", href: "/insights" },
    ],
  },
];

export default function Footer() {
  const { language } = useLanguage();
  const msg = getMessages(language);
  const l = (path: string) => localizePath(path, language);

  return (
    <footer className="border-t border-slate-200 bg-[#071C39] text-slate-200">
      <div className="site-container py-14 md:py-16">
        <div className="grid gap-10 border-b border-white/15 pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo inverse />
            <p className="mt-5 max-w-sm text-sm leading-6 text-slate-300">
              {msg.footer.tagline}
            </p>
            <div className="mt-6 space-y-2.5">
              <a
                href="mailto:contact@rvit.co.in"
                className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-blue-300"
              >
                <Mail size={16} aria-hidden="true" />
                contact@rvit.co.in
              </a>
              <div>
                <Link
                  href={l("/contact")}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-blue-300 hover:text-white"
                >
                  {msg.footer.cta} <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            {columns.map((col) => (
              <div key={col.heading}>
                <h2 className="text-xs font-bold uppercase tracking-wider text-white">
                  {col.heading}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={l(link.href)}
                        className="text-sm text-slate-300 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-7 text-xs text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>&copy; {new Date().getFullYear()} RV IT Consulting. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <Link href={l("/privacy-policy")} className="hover:text-white">
              {msg.footer.privacy}
            </Link>
            <Link href={l("/terms-of-service")} className="hover:text-white">
              {msg.footer.terms}
            </Link>
            <Link href={l("/cookie-policy")} className="hover:text-white">
              {msg.footer.cookies}
            </Link>
            <Link href={l("/contact")} className="hover:text-white">
              {msg.footer.contact}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
