import React from "react";
import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";

const Newsletter = () => {
  return (
    <section
      aria-labelledby="rfq-cta-heading"
      className="px-6 my-20 max-w-6xl mx-auto"
    >
      <div className="relative overflow-hidden rounded-2xl bg-slate-900 px-6 py-12 sm:px-12 sm:py-16 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-green-500/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-green-400">
              Enterprise &amp; Fleet Volume Pricing
            </p>
            <h2
              id="rfq-cta-heading"
              className="mt-2.5 text-2xl sm:text-3xl font-semibold tracking-tight text-white"
            >
              Ordering 10+ seats or outfitting a fleet?
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
              Get GST-compliant volume quotes, multi-year license renewals, and
              dedicated account support directly from our procurement team.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/partners#become-a-partner"
              className="group inline-flex items-center justify-center gap-2 h-11 px-6 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 hover:scale-103 active:scale-95 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Request a Custom Quote</span>
              <ArrowRight
                size={16}
                className="group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </Link>
            <a
              href="mailto:sales@global-tech.in?subject=B2B%20Volume%20Quote%20Request"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-lg border border-slate-700 bg-slate-800/60 text-slate-200 text-sm font-medium hover:border-slate-500 hover:text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <Mail size={15} aria-hidden="true" />
              <span>sales@global-tech.in</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
