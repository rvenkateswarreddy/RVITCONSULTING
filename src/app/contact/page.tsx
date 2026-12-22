import { Suspense } from "react";
import { Clock, Mail, MessageSquare } from "lucide-react";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";
import ContactForm from "./ContactForm";

export const metadata = createPageMetadata(
  "Contact RV IT Consulting",
  "Talk to RV IT Consulting about technology projects, IT staffing, project support, corporate training, or business marketing.",
  "/contact",
);

export default function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="Contact Us"
        title="Start a focused conversation with our team."
        description="Tell us about your technology project, hiring requirement, project support coverage, or corporate training goals. We respond within one business day."
      />

      <section className="section-pad bg-white">
        <div className="site-container">
          <div className="grid-12 items-start">
            <aside className="col-span-4 space-y-6 md:col-span-8 lg:col-span-4">
              <div className="rounded border border-slate-200 bg-[#F1F5F9] p-6">
                <h2 className="text-xl font-bold text-[#071C39]">Direct Channels</h2>
                <div className="mt-6 space-y-5 border-t border-slate-200 pt-5">
                  <div className="flex gap-3.5">
                    <Mail className="mt-0.5 shrink-0 text-[#1456D9]" size={18} aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#071C39]">
                        Email
                      </p>
                      <a
                        href="mailto:contact@rvit.co.in"
                        className="mt-0.5 block text-sm font-semibold text-[#1456D9] hover:underline"
                      >
                        contact@rvit.co.in
                      </a>
                    </div>
                  </div>
                  <div className="flex gap-3.5">
                    <Clock className="mt-0.5 shrink-0 text-[#1456D9]" size={18} aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#071C39]">
                        Response Time
                      </p>
                      <p className="mt-0.5 text-sm text-slate-600">
                        Typically within one business day
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-3.5">
                    <MessageSquare
                      className="mt-0.5 shrink-0 text-[#1456D9]"
                      size={18}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#071C39]">
                        What Happens Next
                      </p>
                      <p className="mt-0.5 text-sm text-slate-600">
                        A structured discovery call with the relevant engineering, staffing, or
                        training lead.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            <div className="col-span-4 md:col-span-8 lg:col-span-8">
              <div className="rounded border border-slate-200 bg-[#F1F5F9] p-6 md:p-8">
                <h2 className="text-2xl font-bold text-[#071C39]">Enquiry Form</h2>
                <p className="mt-1 text-sm text-slate-600">Fields marked with * are required.</p>
                <div className="mt-6">
                  <Suspense fallback={null}>
                    <ContactForm />
                  </Suspense>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
