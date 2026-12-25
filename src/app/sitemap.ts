import type { MetadataRoute } from "next";
import { siteUrl } from "./seo";
import { servicesData } from "@/data/services";
import { caseStudies } from "@/data/portfolio";
import { industriesData } from "@/data/industries";
import { activeVacancies } from "@/data/careers";
import { trainingProgramsData } from "@/data/training";
import { insightsData } from "@/data/insights";
import { locales, localizePath } from "@/i18n/config";

const staticRoutes = [
  "/",
  "/services",
  "/project-support",
  "/dedicated-teams",
  "/staffing",
  "/careers",
  "/careers/apply",
  "/corporate-trainings",
  "/generative-ai-training",
  "/flight-bookings",
  "/industries",
  "/portfolio",
  "/marketing",
  "/profile-services",
  "/about",
  "/leadership",
  "/insights",
  "/contact",
  "/privacy-policy",
  "/terms-of-service",
  "/cookie-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const dynamicRoutes = [
    ...servicesData.map((s) => `/services/${s.slug}`),
    ...caseStudies.map((c) => `/portfolio/${c.slug}`),
    ...industriesData.map((i) => `/industries/${i.slug}`),
    ...activeVacancies.map((v) => `/careers/${v.slug}`),
    ...trainingProgramsData.map((t) => `/corporate-trainings/${t.slug}`),
    ...insightsData.map((a) => `/insights/${a.slug}`),
  ];

  const allRoutes = [...staticRoutes, ...dynamicRoutes];

  return allRoutes.flatMap((route) =>
    locales.map((locale) => {
      const localized = localizePath(route, locale);
      return {
        url: `${siteUrl}${localized === "/" ? "" : localized}`,
        lastModified,
        changeFrequency: route === "/" ? ("weekly" as const) : ("monthly" as const),
        priority: route === "/" ? 1 : route === "/contact" || route === "/services" ? 0.9 : 0.75,
      };
    }),
  );
}
