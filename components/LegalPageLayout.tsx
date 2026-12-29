import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";

export interface LegalSection {
  id: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageLayoutProps {
  activePath: "/privacy" | "/terms" | "/refund-policy" | "/compliance";
  title: string;
  summary: string;
  lastUpdated: string;
  sections: LegalSection[];
}

const POLICY_LINKS: {
  href: LegalPageLayoutProps["activePath"];
  label: string;
}[] = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Sale" },
  { href: "/refund-policy", label: "License & Refund Policy" },
  { href: "/compliance", label: "GST & Compliance" },
];

export default function LegalPageLayout({
  activePath,
  title,
  summary,
  lastUpdated,
  sections,
}: LegalPageLayoutProps) {
  return (
    <>
      <Navbar />
      <main id="store" className="bg-white">
        {/* Header band */}
        <header className="border-b border-slate-100 bg-slate-50/70">
          <div className="max-w-6xl mx-auto px-6 py-12 sm:py-16">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              {title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {summary}
            </p>
            <p className="mt-4 text-xs text-slate-500">
              Last updated: <span className="font-medium">{lastUpdated}</span>
            </p>

            {/* Quick cross-links between all 4 policy pages */}
            <nav
              aria-label="Legal and compliance pages"
              className="mt-6 flex flex-wrap gap-2"
            >
              {POLICY_LINKS.map((link) => {
                const isActive = link.href === activePath;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors ${
                      isActive
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </header>

        {/* Body with sticky table of contents */}
        <div className="max-w-6xl mx-auto px-6 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            {/* Table of Contents */}
            <aside className="lg:col-span-4 xl:col-span-3">
              <div className="lg:sticky lg:top-24 rounded-xl border border-slate-200 bg-slate-50/50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  On this page
                </p>
                <ol className="space-y-2 text-sm">
                  {sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="text-slate-600 hover:text-slate-900 hover:underline transition-colors leading-snug block"
                      >
                        {idx + 1}. {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </aside>

            {/* Content sections */}
            <div className="lg:col-span-8 xl:col-span-9 space-y-10">
              {sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 pb-8 border-b border-slate-100 last:border-b-0 last:pb-0"
                >
                  <h2 className="text-xl font-semibold tracking-tight text-slate-900">
                    {idx + 1}. {section.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
                    {section.paragraphs.map((text, pIdx) => (
                      <p key={pIdx}>{text}</p>
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed list-disc pl-5 marker:text-slate-400">
                      {section.bullets.map((item, bIdx) => (
                        <li key={bIdx}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {/* Contact / Clarification Card */}
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    Questions about this policy?
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    Reach our Bengaluru procurement &amp; compliance desk for
                    clarifications or formal vendor documentation.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href="mailto:sales@global-tech.in"
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors"
                  >
                    <Mail size={13} aria-hidden="true" />
                    <span>sales@global-tech.in</span>
                  </a>
                  <a
                    href="tel:+918041238900"
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-xs font-medium hover:bg-slate-50 transition-colors"
                  >
                    <Phone size={13} aria-hidden="true" />
                    <span>+91 80 4123 8900</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
