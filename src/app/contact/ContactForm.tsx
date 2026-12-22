"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Send } from "lucide-react";
import { functionsEndpoint } from "@/lib/functions-api";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  category: "Technology Projects",
  service: "",
  message: "",
  website: "",
};

const serviceParamMap: Record<string, { category: string; service: string }> = {
  "software-engineering": { category: "Technology Projects", service: "Software engineering" },
  "digital-engineering": { category: "Technology Projects", service: "Software engineering" },
  "web-development": { category: "Technology Projects", service: "Web development" },
  "mobile-application-development": { category: "Technology Projects", service: "Mobile app development" },
  "cloud-engineering": { category: "Technology Projects", service: "Cloud modernization" },
  "cloud-modernization": { category: "Technology Projects", service: "Cloud modernization" },
  "devops-and-automation": { category: "Technology Projects", service: "DevOps support" },
  "data-engineering-and-analytics": { category: "Technology Projects", service: "Data and analytics" },
  "data-intelligence": { category: "Technology Projects", service: "Data and analytics" },
  "generative-ai-and-automation": { category: "Technology Projects", service: "Generative AI" },
  "enterprise-applications": { category: "Technology Projects", service: "ServiceNow" },
  "security-and-resilience": { category: "Technology Projects", service: "Security and resilience" },
  "project-support": { category: "Project Support", service: "Project support" },
  "dedicated-teams": { category: "Technology Projects", service: "Dedicated engineering teams" },
  "talent-delivery": { category: "Recruitment & Staffing", service: "Technology recruitment" },
  "staffing": { category: "Recruitment & Staffing", service: "Technology recruitment" },
  "corporate-trainings": { category: "Corporate Learning", service: "Corporate training" },
  "training-enablement": { category: "Corporate Learning", service: "Corporate training" },
  "generative-ai-training": { category: "Corporate Learning", service: "Generative AI training" },
  "marketing-support": { category: "Other Business Requirements", service: "Business marketing support" },
  "profile-services": { category: "Other Business Requirements", service: "Career profile marketing" },
};

const serviceOptionsByCategory: Record<string, string[]> = {
  "Technology Projects": [
    "Software engineering",
    "Web development",
    "Mobile app development",
    "Cloud modernization",
    "DevOps support",
    "Data and analytics",
    "Generative AI",
    "Dedicated engineering teams",
    "ServiceNow",
    "Workday",
    "Security and resilience",
  ],
  "Recruitment & Staffing": [
    "Technology recruitment",
    "Contract staffing",
    "Permanent hiring",
    "HR and talent support",
  ],
  "Project Support": [
    "Project support",
    "Technical support",
    "Contract support",
    "Part-time 4-hour support",
    "Full-time 8-hour support",
  ],
  "Corporate Learning": [
    "Corporate training",
    "Generative AI training",
    "Cloud & DevOps training",
    "Data Science & Power BI training",
    "Team workshops",
  ],
  "Other Business Requirements": [
    "Business marketing support",
    "Career profile marketing",
    "IT consulting",
    "Other",
  ],
};

interface ContactFormProps {
  defaultCategory?: string;
  defaultService?: string;
}

export default function ContactForm({
  defaultCategory,
  defaultService,
}: ContactFormProps) {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    ...initialForm,
    category: defaultCategory || initialForm.category,
    service: defaultService || initialForm.service,
  });
  const [loading, setLoading] = useState(false);
  const [reference, setReference] = useState("");
  const [error, setError] = useState("");
  const lastSubmissionHash = useRef<string>("");

  useEffect(() => {
    const serviceParam = searchParams.get("service");
    if (!serviceParam) return;
    const mapped = serviceParamMap[serviceParam];
    if (!mapped) return;
    setFormData((current) => ({
      ...current,
      category: mapped.category,
      service: mapped.service,
    }));
  }, [searchParams]);

  const availableServices =
    serviceOptionsByCategory[formData.category] ??
    serviceOptionsByCategory["Technology Projects"];

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;
    setFormData((current) => {
      if (name === "category") {
        const nextOptions = serviceOptionsByCategory[value] ?? [];
        return {
          ...current,
          category: value,
          service: nextOptions[0] ?? "",
        };
      }
      return { ...current, [name]: value };
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (loading) return;

    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim().toLowerCase();
    const cleanMessage = formData.message.trim();
    const selectedService = formData.service || availableServices[0] || "IT consulting";

    if (!cleanName || !cleanEmail || cleanMessage.length < 10) {
      setError("Please complete all required fields (message must be at least 10 characters).");
      return;
    }

    // Duplicate submission protection within the same session
    const submissionSignature = `${cleanEmail}|${selectedService}|${cleanMessage.slice(0, 80)}`;
    if (lastSubmissionHash.current === submissionSignature) {
      setError(
        "This enquiry has already been submitted. Please allow one business day for our response or modify your details to send a new request.",
      );
      return;
    }

    setLoading(true);
    setError("");
    setReference("");

    try {
      const response = await fetch(functionsEndpoint("submitContact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: formData.phone.trim(),
          company: formData.company.trim(),
          service: `${formData.category}: ${selectedService}`,
          message: cleanMessage,
          website: formData.website,
        }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Unable to submit your enquiry.");
      }

      lastSubmissionHash.current = submissionSignature;
      setReference(result.reference || "Submitted");
      setFormData({
        ...initialForm,
        category: defaultCategory || initialForm.category,
        service: defaultService || "",
      });
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "We could not submit your enquiry.",
      );
    } finally {
      setLoading(false);
    }
  };

  const fieldClass =
    "w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#172B4D] transition focus:border-[#1456D9] focus:ring-2 focus:ring-[#1456D9]/20";

  return (
    <form onSubmit={handleSubmit} className="relative space-y-5" noValidate>
      {/* Honeypot */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={handleChange}
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071C39]">
            Full name *
          </label>
          <input
            id="name"
            name="name"
            required
            maxLength={100}
            value={formData.name}
            onChange={handleChange}
            className={fieldClass}
            autoComplete="name"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071C39]">
            Work email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            maxLength={160}
            value={formData.email}
            onChange={handleChange}
            className={fieldClass}
            autoComplete="email"
            placeholder="name@company.com"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071C39]">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            maxLength={40}
            value={formData.phone}
            onChange={handleChange}
            className={fieldClass}
            autoComplete="tel"
            placeholder="+1 / +91 ..."
          />
        </div>
        <div>
          <label htmlFor="company" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071C39]">
            Company / Organization
          </label>
          <input
            id="company"
            name="company"
            maxLength={120}
            value={formData.company}
            onChange={handleChange}
            className={fieldClass}
            autoComplete="organization"
            placeholder="Company name"
          />
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="category" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071C39]">
            Enquiry type *
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className={fieldClass}
          >
            {Object.keys(serviceOptionsByCategory).map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="service" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071C39]">
            Specific area *
          </label>
          <select
            id="service"
            name="service"
            required
            value={formData.service}
            onChange={handleChange}
            className={fieldClass}
          >
            <option value="">Select an area</option>
            {availableServices.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071C39]">
          Project, role, or requirement details *
        </label>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={3000}
          rows={5}
          value={formData.message}
          onChange={handleChange}
          className={fieldClass}
          placeholder="Share your goals, timeline, or technical context..."
        />
      </div>

      {reference && (
        <div
          className="flex items-start gap-3 rounded border border-emerald-300 bg-emerald-50 p-4 text-emerald-900"
          role="status"
          aria-live="polite"
        >
          <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-700" size={18} aria-hidden="true" />
          <div className="text-sm">
            <p className="font-bold">Enquiry received</p>
            <p className="mt-0.5">
              Reference ID: <span className="font-mono font-semibold">{reference}</span>. Our team
              will respond within one business day.
            </p>
          </div>
        </div>
      )}

      {error && (
        <div
          className="rounded border border-red-300 bg-red-50 p-4 text-sm font-medium text-red-800"
          role="alert"
        >
          {error} You can also email{" "}
          <a className="font-semibold underline" href="mailto:contact@rvit.co.in">
            contact@rvit.co.in
          </a>
          .
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-5 text-slate-500">
          Notifications are routed securely to contact@rvit.co.in and handled in accordance with
          our privacy policy.
        </p>
        <button
          type="submit"
          disabled={loading}
          aria-busy={loading}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send size={15} aria-hidden="true" />
          {loading ? "Submitting..." : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
