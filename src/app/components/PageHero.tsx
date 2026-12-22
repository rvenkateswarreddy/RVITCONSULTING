import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PageHeroProps {
  context?: string;
  title: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image?: { src: string; alt: string };
  surface?: "white" | "slate" | "navy";
}

export default function PageHero({
  context,
  title,
  description,
  primaryCta,
  secondaryCta,
  image,
  surface = "slate",
}: PageHeroProps) {
  const isDark = surface === "navy";
  const bgClass =
    surface === "navy"
      ? "border-white/10 bg-[#071C39] text-white"
      : surface === "white"
        ? "border-slate-200 bg-white text-[#172B4D]"
        : "border-slate-200 bg-[#F1F5F9] text-[#172B4D]";

  return (
    <section className={`border-b ${bgClass}`}>
      <div className="site-container py-14 md:py-20">
        <div className="grid-12 items-center">
          <div className={image ? "col-span-4 md:col-span-8 lg:col-span-7" : "col-span-4 md:col-span-8 lg:col-span-9"}>
            {context && (
              <p
                className={`mb-3 text-sm font-medium ${
                  isDark ? "text-blue-300" : "text-[#1456D9]"
                }`}
              >
                {context}
              </p>
            )}
            <h1
              className={`text-3xl font-bold leading-[1.15] sm:text-4xl lg:text-[2.75rem] ${
                isDark ? "!text-white" : "!text-[#071C39]"
              }`}
            >
              {title}
            </h1>
            <p
              className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${
                isDark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {description}
            </p>
            {(primaryCta || secondaryCta) && (
              <div className="mt-8 flex flex-wrap gap-4">
                {primaryCta && (
                  <Link href={primaryCta.href} className={isDark ? "btn-light" : "btn-primary"}>
                    {primaryCta.label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                )}
                {secondaryCta && (
                  <Link
                    href={secondaryCta.href}
                    className={
                      isDark
                        ? "inline-flex items-center gap-2 rounded border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
                        : "btn-secondary"
                    }
                  >
                    {secondaryCta.label}
                  </Link>
                )}
              </div>
            )}
          </div>

          {image && (
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
