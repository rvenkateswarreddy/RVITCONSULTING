import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";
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
        eyebrow="For Candidates · Careers"
        title="Build your next chapter with our engineering and consulting teams."
        description="Explore currently open positions across software engineering, cloud, data, AI, and enterprise platforms—or register in our talent network for upcoming opportunities."
        primaryCta={{ label: "Submit application", href: "/careers/apply" }}
        secondaryCta={{ label: "Hiring talent? Employer portal", href: "/staffing" }}
        image={{
          src: "/assets/media/careers-collaboration.jpg",
          alt: "Engineers and consultants collaborating at work",
        }}
      />
      <CareersClient />
    </div>
  );
}
