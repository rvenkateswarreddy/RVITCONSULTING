"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Briefcase, MapPin, Search } from "lucide-react";
import { activeVacancies, talentNetworkDomains } from "@/data/careers";
import CareerApplicationForm from "../components/CareerApplicationForm";

export default function CareersClient() {
  const [query, setQuery] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [selectedTalentRole, setSelectedTalentRole] = useState("");

  const departments = useMemo(
    () => ["All", ...Array.from(new Set(activeVacancies.map((v) => v.department)))],
    [],
  );

  const filteredVacancies = useMemo(() => {
    const q = query.trim().toLowerCase();
    return activeVacancies.filter((v) => {
      const matchesDept = departmentFilter === "All" || v.department === departmentFilter;
      const matchesQuery =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.department.toLowerCase().includes(q) ||
        v.location.toLowerCase().includes(q) ||
        v.summary.toLowerCase().includes(q);
      return matchesDept && matchesQuery;
    });
  }, [query, departmentFilter]);

  const allTalentRoles = useMemo(
    () => Array.from(new Set(talentNetworkDomains.flatMap((d) => d.roles))),
    [],
  );

  return (
    <div>
      {/* Section 1: Genuine Active Vacancies */}
      <section className="section-pad border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Active Vacancies</p>
              <h2 className="mt-3 text-3xl font-bold text-[#071C39]">
                Currently open positions ({filteredVacancies.length})
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600">
                These roles represent active client and internal requirements. Select any role to
                view full details and apply directly.
              </p>
            </div>
            <Link
              href="#talent-registration"
              className="text-sm font-bold text-[#1456D9] hover:underline"
            >
              Don&apos;t see a match? Register in our Talent Network →
            </Link>
          </div>

          {/* Search & Filter */}
          <div className="mt-8 grid gap-4 rounded border border-slate-200 bg-[#F1F5F9] p-4 md:grid-cols-[1fr_260px]">
            <div className="relative">
              <label htmlFor="vacancy-search" className="sr-only">
                Search open vacancies
              </label>
              <Search
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                id="vacancy-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by role, technology, or location..."
                className="w-full rounded border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-[#172B4D] focus:border-[#1456D9]"
              />
            </div>

            <div>
              <label htmlFor="vacancy-dept" className="sr-only">
                Filter by department
              </label>
              <select
                id="vacancy-dept"
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#172B4D] focus:border-[#1456D9]"
              >
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept === "All" ? "All departments" : dept}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Vacancy List */}
          <div className="mt-6 divide-y divide-slate-200 rounded border border-slate-200 bg-white">
            {filteredVacancies.length === 0 ? (
              <div className="p-8 text-center">
                <p className="font-semibold text-[#071C39]">
                  No active vacancies match your search.
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Clear your filters or submit your profile in the General Talent Registration form
                  below.
                </p>
              </div>
            ) : (
              filteredVacancies.map((vacancy) => (
                <article
                  key={vacancy.id}
                  className="flex flex-col justify-between gap-4 p-6 transition-colors hover:bg-slate-50 md:flex-row md:items-center"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-mono font-semibold text-slate-500">{vacancy.id}</span>
                      <span className="rounded bg-[#EEF4FF] px-2 py-0.5 font-semibold text-[#1456D9]">
                        {vacancy.department}
                      </span>
                      <span className="rounded border border-slate-200 px-2 py-0.5 font-medium text-slate-600">
                        {vacancy.engagementType}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#071C39]">
                      <Link href={`/careers/${vacancy.slug}`} className="hover:text-[#1456D9]">
                        {vacancy.title}
                      </Link>
                    </h3>
                    <p className="max-w-2xl text-sm text-slate-600">{vacancy.summary}</p>
                    <div className="flex flex-wrap gap-4 pt-1 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={13} aria-hidden="true" />
                        {vacancy.location} ({vacancy.workMode})
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase size={13} aria-hidden="true" />
                        {vacancy.experience}
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <Link
                      href={`/careers/${vacancy.slug}`}
                      className="btn-secondary !py-2.5 !px-4 !text-xs"
                    >
                      View details
                    </Link>
                    <Link
                      href={`/careers/apply?role=${encodeURIComponent(vacancy.title)}`}
                      className="btn-primary !py-2.5 !px-4 !text-xs"
                    >
                      Apply <ArrowRight size={13} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Section 2: General Talent Registration (Clearly Separated) */}
      <section id="talent-registration" className="section-pad scroll-mt-24 bg-[#F1F5F9]">
        <div className="site-container">
          <div className="grid-12 items-start">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <p className="eyebrow">General Talent Registration</p>
              <h2 className="mt-3 text-3xl font-bold text-[#071C39]">
                Join our specialist talent network.
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                Not applying to a specific open vacancy above? Register your resume for upcoming
                consulting, contract, and client placement requirements across our core domains.
              </p>

              <div className="mt-6 space-y-4">
                {talentNetworkDomains.map((domain) => (
                  <div
                    key={domain.title}
                    className="rounded border border-slate-200 bg-white p-4"
                  >
                    <h3 className="text-sm font-bold text-[#071C39]">{domain.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {domain.roles.map((role) => (
                        <button
                          key={role}
                          type="button"
                          onClick={() => setSelectedTalentRole(role)}
                          className={`rounded border px-2 py-1 text-xs font-medium transition-colors ${
                            selectedTalentRole === role
                              ? "border-[#1456D9] bg-[#1456D9] text-white"
                              : "border-slate-200 bg-[#F1F5F9] text-[#172B4D] hover:border-[#1456D9]"
                          }`}
                        >
                          {role}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-span-4 md:col-span-8 lg:col-span-7">
              <div className="rounded border border-slate-200 bg-white p-6 shadow-sm md:p-8">
                <h3 className="text-2xl font-bold text-[#071C39]">
                  General Talent Profile Submission
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">
                  Submit your resume to be considered for future roles matching your primary domain.
                </p>
                <div className="mt-6">
                  <CareerApplicationForm
                    mode="talent-network"
                    defaultRole={selectedTalentRole}
                    roleOptions={allTalentRoles}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
