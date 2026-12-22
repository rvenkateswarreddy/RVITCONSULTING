import Link from "next/link";
import { createPageMetadata } from "../seo";
import PageHero from "../components/PageHero";

export const metadata = createPageMetadata(
  "Cookie Policy",
  "How RV IT Consulting uses essential storage and optional cookie preferences.",
  "/cookie-policy",
);

export default function CookiePolicyPage() {
  return (
    <div>
      <PageHero
        eyebrow="Legal"
        title="Cookie Policy"
        description="How RV IT Consulting uses browser storage and respects your preference choices."
      />
      <section className="section-pad bg-white">
        <div className="site-container">
          <div className="mx-auto max-w-3xl space-y-6 text-sm leading-7 text-slate-700">
            <div>
              <h2 className="text-xl font-bold text-[#071C39]">1. Essential Storage</h2>
              <p className="mt-2">
                We store your cookie consent selection locally in your browser (
                <code>rvit-cookie-preference</code>) so we do not repeatedly display the preference
                notice on subsequent visits.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#071C39]">2. Analytics &amp; Consent</h2>
              <p className="mt-2">
                Optional analytics only run when explicitly enabled via the cookie preference
                controls. Choosing &ldquo;Essential only&rdquo; restricts storage to strictly
                necessary preferences.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-[#071C39]">3. Contact</h2>
              <p className="mt-2">
                Questions about this notice can be directed to{" "}
                <a href="mailto:contact@rvit.co.in" className="font-semibold text-[#1456D9] underline">
                  contact@rvit.co.in
                </a>{" "}
                or reviewed alongside our{" "}
                <Link href="/privacy-policy" className="font-semibold text-[#1456D9] underline">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
