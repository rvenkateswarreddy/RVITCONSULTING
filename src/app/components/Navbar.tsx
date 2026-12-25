"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo";
import LanguageSelector from "./LanguageSelector";
import { useLanguage } from "./LanguageProvider";
import { localizePath, stripLocalePrefix } from "@/i18n/config";
import { megaNavigation, type NavGroup } from "@/data/site";

export default function Navbar() {
  const pathname = usePathname();
  const { language } = useLanguage();
  const cleanPathname = stripLocalePrefix(pathname || "/");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMenu(null);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        setMobileOpen(false);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const currentGroup: NavGroup | undefined = megaNavigation.find((g) => g.id === activeMenu);

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => setActiveMenu(null)}
        className={`sticky top-0 z-50 border-b transition-shadow duration-200 ${
          scrolled
            ? "border-slate-200 bg-white/98 shadow-sm backdrop-blur-md"
            : "border-slate-200/80 bg-white/95 backdrop-blur-md"
        }`}
      >
      <div className="site-container flex h-[76px] items-center justify-between gap-3 2xl:gap-6">
        <Link href={localizePath("/", language)} className="flex shrink-0 items-center" aria-label="RV IT Consulting home">
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary navigation">
          {megaNavigation.map((group) => {
            const isActive =
              cleanPathname === group.href ||
              (group.href !== "/" && cleanPathname.startsWith(group.href));
            const isOpen = activeMenu === group.id;
            return (
              <div
                key={group.id}
                onMouseEnter={() => setActiveMenu(group.id)}
                className="relative shrink-0"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`mega-${group.id}`}
                  onClick={() => setActiveMenu(isOpen ? null : group.id)}
                  className={`inline-flex items-center gap-1 whitespace-nowrap rounded px-2 py-2 text-[12.5px] font-semibold transition-colors 2xl:px-3 2xl:text-[13.5px] ${
                    isOpen || isActive
                      ? "bg-[#F1F5F9] text-[#1456D9]"
                      : "text-[#172B4D] hover:bg-slate-50 hover:text-[#1456D9]"
                  }`}
                >
                  {group.label}
                  <ChevronDown
                    size={13}
                    className={`shrink-0 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
              </div>
            );
          })}
          <Link
            href={localizePath("/flight-bookings", language)}
            className={`whitespace-nowrap rounded px-2 py-2 text-[12.5px] font-semibold transition-colors 2xl:px-3 2xl:text-[13.5px] ${
              cleanPathname === "/flight-bookings"
                ? "bg-[#F1F5F9] text-[#1456D9]"
                : "text-[#172B4D] hover:bg-slate-50 hover:text-[#1456D9]"
            }`}
          >
            Flight Bookings
          </Link>
        </nav>

        <div className="hidden shrink-0 items-center gap-2 xl:flex 2xl:gap-3">
          <LanguageSelector />
          <Link
            href={localizePath("/contact", language)}
            className="btn-primary whitespace-nowrap !py-2 !px-3 !text-[12.5px] 2xl:!px-4 2xl:!text-[13.5px]"
          >
            Discuss your project
            <ArrowUpRight size={14} className="shrink-0" aria-hidden="true" />
          </Link>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <LanguageSelector />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-slate-300 text-[#071C39]"
            onClick={() => setMobileOpen((prev) => !prev)}
            data-testid="menu-toggle"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Panel */}
      {currentGroup && (
        <div
          id={`mega-${currentGroup.id}`}
          className="hidden border-t border-slate-200 bg-white shadow-lg xl:block"
        >
          <div className="site-container py-8">
            <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {currentGroup.intent}
              </p>
              <Link
                href={localizePath(currentGroup.href, language)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#1456D9] hover:underline"
              >
                View {currentGroup.label} overview <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-12 gap-8">
              <div
                className={`grid gap-8 ${
                  currentGroup.featured
                    ? "col-span-8 grid-cols-2"
                    : "col-span-12 grid-cols-2 md:grid-cols-3"
                }`}
              >
                {currentGroup.columns.map((col) => (
                  <div key={col.heading}>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#071C39]">
                      {col.heading}
                    </h3>
                    <ul className="mt-3 space-y-2">
                      {col.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={localizePath(item.href, language)}
                            className="group block rounded p-2 -mx-2 transition-colors hover:bg-[#F1F5F9]"
                          >
                            <span className="block text-sm font-semibold text-[#071C39] group-hover:text-[#1456D9]">
                              {item.label}
                            </span>
                            {item.description && (
                              <span className="mt-0.5 block text-xs text-slate-500">
                                {item.description}
                              </span>
                            )}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {currentGroup.featured && (
                <div className="col-span-4 rounded border border-slate-200 bg-[#F1F5F9] p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1456D9]">
                    {currentGroup.featured.eyebrow}
                  </p>
                  <h4 className="mt-2 text-lg font-bold text-[#071C39]">
                    {currentGroup.featured.title}
                  </h4>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {currentGroup.featured.summary}
                  </p>
                  <Link
                    href={localizePath(currentGroup.featured.href, language)}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#1456D9] hover:underline"
                  >
                    {currentGroup.featured.cta} <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      </header>

      {/* Mobile & Medium Screen Navigation Drawer (outside header so backdrop-filter does not trap fixed positioning) */}
      <div
        id="mobile-navigation"
        data-open={mobileOpen ? "true" : "false"}
        aria-hidden={!mobileOpen}
        className={`fixed inset-x-0 top-[76px] bottom-0 z-40 overflow-y-auto bg-white transition-opacity duration-200 xl:hidden ${
          mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="site-container space-y-6 py-6">
          {megaNavigation.map((group) => (
            <div key={group.id} className="border-b border-slate-200 pb-5">
              <Link
                href={localizePath(group.href, language)}
                tabIndex={mobileOpen ? 0 : -1}
                className="flex items-center justify-between text-base font-bold text-[#071C39]"
              >
                {group.label}
                <ArrowRight size={16} className="text-[#1456D9]" aria-hidden="true" />
              </Link>
              <div className="mt-3 grid gap-2 pl-2">
                {group.columns.flatMap((col) =>
                  col.items.map((item) => (
                    <Link
                      key={item.href}
                      href={localizePath(item.href, language)}
                      tabIndex={mobileOpen ? 0 : -1}
                      className="py-1 text-sm text-slate-600 hover:text-[#1456D9]"
                    >
                      {item.label}
                    </Link>
                  )),
                )}
              </div>
            </div>
          ))}

          <div className="border-b border-slate-200 pb-5">
            <Link
              href={localizePath("/flight-bookings", language)}
              tabIndex={mobileOpen ? 0 : -1}
              className="flex items-center justify-between text-base font-bold text-[#071C39]"
            >
              Flight Bookings
              <ArrowRight size={16} className="text-[#1456D9]" aria-hidden="true" />
            </Link>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Language
              </span>
              <LanguageSelector compact />
            </div>
            <a
              href="mailto:contact@rvit.co.in"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex items-center gap-2 text-sm font-semibold text-[#172B4D]"
            >
              <Mail size={16} className="text-[#1456D9]" aria-hidden="true" />
              contact@rvit.co.in
            </a>
            <Link
              href={localizePath("/contact", language)}
              tabIndex={mobileOpen ? 0 : -1}
              className="btn-primary w-full"
            >
              Discuss your project <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
