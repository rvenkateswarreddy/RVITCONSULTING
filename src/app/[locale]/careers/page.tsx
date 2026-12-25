import { createPageMetadata } from "@/app/seo";
import PageHero from "@/app/components/PageHero";
import CareersClient from "./CareersClient";

export const metadata = createPageMetadata(
  "Careers & Open Roles",
  "Search active technology vacancies at RV IT Consulting or register your profile in our specialist talent network.",
  "/careers",
);

export default function CareersPage() {
  return (
    <div>
      <PageHero
        context="For Candidates"
        title="Open positions and specialist talent network."
        description="Explore currently open roles across software engineering, cloud, data, AI, and enterprise platforms—or register your resume for upcoming consulting requirements."
        primaryCta={{ label: "Submit application", href: "/careers/apply" }}
        secondaryCta={{ label: "Hiring talent? Employer portal", href: "/staffing" }}
        image={{
          src: "/assets/media/careers-collaboration.jpg",
          alt: "Engineers and consultants collaborating at work",
        }}
        surface="white"
      />
      <CareersClient />
    </div>
  );
}
