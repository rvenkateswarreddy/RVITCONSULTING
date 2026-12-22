import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  image?: { src: string; alt: string };
  dark?: boolean;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  image,
  dark = false,
}: PageHeroProps) {
  return (
    <section
      className={`border-b ${
        dark
          ? "border-white/10 bg-[#071C39] text-white"
          : "border-slate-200 bg-[#F1F5F9] text-[#172B4D]"
      }`}
    >
      <div className="site-container py-14 md:py-20">
        <div className="grid-12 items-center">
          <div className={image ? "col-span-4 md:col-span-8 lg:col-span-7" : "col-span-4 md:col-span-8 lg:col-span-9"}>
            <p className={`eyebrow hero-stagger-1 ${dark ? "eyebrow--light" : ""}`}>
              {eyebrow}
            </p>
            <h1
              className={`hero-stagger-2 mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
                dark ? "!text-white" : "!text-[#071C39]"
              }`}
            >
              {title}
            </h1>
            <p
              className={`hero-stagger-3 mt-5 max-w-2xl text-base leading-7 sm:text-lg ${
                dark ? "text-slate-300" : "text-slate-600"
              }`}
            >
              {description}
            </p>
            {(primaryCta || secondaryCta) && (
              <div className="hero-stagger-4 mt-8 flex flex-wrap gap-4">
                {primaryCta && (
                  <Link href={primaryCta.href} className="btn-primary">
                    {primaryCta.label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                )}
                {secondaryCta && (
                  <Link
                    href={secondaryCta.href}
                    className={
                      dark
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
              <div className="relative aspect-[16/10] overflow-hidden rounded border border-slate-200/80 bg-slate-200 shadow-sm">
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
