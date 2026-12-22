"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, FileUp, Send } from "lucide-react";
import { functionsEndpoint } from "@/lib/functions-api";

interface CareerApplicationFormProps {
  defaultRole?: string;
  roleOptions?: string[];
  mode?: "vacancy" | "talent-network";
}

const allowedExtensions = [".pdf", ".doc", ".docx"];
const maxBytes = 5 * 1024 * 1024;

export default function CareerApplicationForm({
  defaultRole = "",
  roleOptions = [],
  mode = "vacancy",
}: CareerApplicationFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [job, setJob] = useState(defaultRole);
  const [website, setWebsite] = useState("");
  const [resume, setResume] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const lastSubmittedRef = useRef("");

  useEffect(() => {
    if (defaultRole) setJob(defaultRole);
  }, [defaultRole]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    const file = event.target.files?.[0] ?? null;
    if (!file) {
      setResume(null);
      return;
    }
    const lowerName = file.name.toLowerCase();
    const hasValidExt = allowedExtensions.some((ext) => lowerName.endsWith(ext));
    if (!hasValidExt) {
      setError("Please upload a PDF, DOC, or DOCX resume.");
      event.target.value = "";
      setResume(null);
      return;
    }
    if (file.size > maxBytes) {
      setError("Resume file size must be under 5 MB.");
      event.target.value = "";
      setResume(null);
      return;
    }
    setResume(file);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanJob = job.trim();

    if (!cleanName || !cleanEmail || !cleanJob || !resume) {
      setError("Name, email, target role, and resume (PDF, DOC, or DOCX) are required.");
      return;
    }

    const signature = `${cleanEmail}|${cleanJob}|${resume.name}`;
    if (lastSubmittedRef.current === signature) {
      setError("You have already submitted this application in the current session.");
      return;
    }

    setLoading(true);
    setError("");
    setReference("");

    try {
      const payload = new FormData();
      payload.set("name", cleanName);
      payload.set("email", cleanEmail);
      payload.set("job", cleanJob);
      payload.set("website", website);
      payload.set("resume", resume);

      const response = await fetch(functionsEndpoint("submitCareer"), {
        method: "POST",
        body: payload,
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Unable to submit your application.");
      }

      lastSubmittedRef.current = signature;
      setReference(result.reference || "Submitted");
      setName("");
      setEmail("");
      setResume(null);
      event.currentTarget.reset();
    } catch (submissionError) {
      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "We could not submit your application.",
      );
    } finally {
      setLoading(false);
    }
  };

  const fieldClass =
    "w-full rounded border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#172B4D] transition focus:border-[#1456D9] focus:ring-2 focus:ring-[#1456D9]/20";

  return (
    <form onSubmit={handleSubmit} className="relative space-y-5" noValidate>
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor="career-website">Website</label>
        <input
          id="career-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor="candidate-name" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071C39]">
            Full name *
          </label>
          <input
            id="candidate-name"
            name="name"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={fieldClass}
            autoComplete="name"
            placeholder="Your full name"
          />
        </div>
        <div>
          <label htmlFor="candidate-email" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071C39]">
            Email address *
          </label>
          <input
            id="candidate-email"
            name="email"
            type="email"
            required
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass}
            autoComplete="email"
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="candidate-job" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071C39]">
          {mode === "vacancy" ? "Position / Role *" : "Primary Technology / Domain *"}
        </label>
        {roleOptions.length > 0 ? (
          <select
            id="candidate-job"
            name="job"
            required
            value={job}
            onChange={(e) => setJob(e.target.value)}
            className={fieldClass}
          >
            <option value="">Select a role or domain</option>
            {roleOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        ) : (
          <input
            id="candidate-job"
            name="job"
            required
            maxLength={120}
            value={job}
            onChange={(e) => setJob(e.target.value)}
            className={fieldClass}
            placeholder="e.g. Senior Java Full Stack Engineer"
          />
        )}
      </div>

      <div>
        <label htmlFor="candidate-resume" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#071C39]">
          Resume / CV (PDF, DOC, DOCX — max 5 MB) *
        </label>
        <div className="rounded border border-dashed border-slate-300 bg-[#F1F5F9] p-4">
          <div className="flex items-center gap-3">
            <FileUp size={18} className="shrink-0 text-[#1456D9]" aria-hidden="true" />
            <input
              id="candidate-resume"
              name="resume"
              type="file"
              required
              accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
              onChange={handleFileChange}
              className="w-full text-sm text-slate-700 file:mr-4 file:rounded file:border-0 file:bg-[#071C39] file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-[#1456D9]"
            />
          </div>
          {resume && (
            <p className="mt-2 text-xs font-medium text-slate-600">
              Selected: {resume.name} ({Math.round(resume.size / 1024)} KB)
            </p>
          )}
        </div>
      </div>

      {reference && (
        <div
          className="flex items-start gap-3 rounded border border-emerald-300 bg-emerald-50 p-4 text-emerald-900"
          role="status"
          aria-live="polite"
        >
          <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-700" size={18} aria-hidden="true" />
          <div className="text-sm">
            <p className="font-bold">Application received</p>
            <p className="mt-0.5">
              Reference ID: <span className="font-mono font-semibold">{reference}</span>. Our
              recruitment team will review your profile and contact you regarding suitable next steps.
            </p>
          </div>
        </div>
      )}

      {error && (
        <div
          className="rounded border border-red-300 bg-red-50 p-4 text-sm font-medium text-red-800"
          role="alert"
        >
          {error}
        </div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-xs leading-5 text-slate-500">
          Resumes are stored privately and reviewed strictly for recruitment and project staffing.
        </p>
        <button
          type="submit"
          disabled={loading}
          aria-busy={loading}
          className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send size={15} aria-hidden="true" />
          {loading ? "Submitting..." : mode === "vacancy" ? "Submit application" : "Register profile"}
        </button>
      </div>
    </form>
  );
}
