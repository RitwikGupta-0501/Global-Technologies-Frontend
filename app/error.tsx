"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Home, Mail, RotateCcw } from "lucide-react";

const shortcuts = [
  {
    title: "All Products",
    cta: "Explore catalog",
    badge: "B2B",
    href: "/shop",
    cardClass: "bg-green-200",
    headingClass: "from-slate-800 to-green-700",
    badgeClass: "bg-white/75 text-green-800",
  },
  {
    title: "Software Licenses",
    cta: "Browse keys",
    badge: "Instant",
    href: "/software",
    cardClass: "bg-orange-200",
    headingClass: "from-slate-800 to-[#b45309]",
    badgeClass: "bg-white/75 text-orange-800",
  },
  {
    title: "Fleet Dashcams",
    cta: "View hardware",
    badge: "Pan-India",
    href: "/hardware",
    cardClass: "bg-blue-200",
    headingClass: "from-slate-800 to-[#1d4ed8]",
    badgeClass: "bg-white/75 text-blue-800",
  },
];

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Route error boundary caught:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <header className="border-b border-slate-100 px-6 py-4">
        <div className="max-w-6xl mx-auto">
          <Link href="/" className="inline-block">
            <Image
              src="/logo.png"
              alt="Global-Tech"
              width={140}
              height={36}
              className="h-9 w-auto object-contain"
              priority
            />
          </Link>
        </div>
      </header>

      <main className="flex-1 px-6 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto">
          {/* Blur-reveal centerpiece matching NotFoundExperience.tsx */}
          <div className="text-center max-w-2xl mx-auto">
            <p
              aria-hidden="true"
              className="animate-blur-reveal text-[84px] sm:text-[124px] lg:text-[144px] font-semibold leading-none tracking-tight bg-gradient-to-b from-slate-900 via-slate-700 to-amber-600 bg-clip-text text-transparent select-none"
              style={{ animationDelay: "0ms" }}
            >
              500
            </p>

            <h1
              className="animate-blur-reveal mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900"
              style={{ animationDelay: "120ms" }}
            >
              Something went wrong on this page.
            </h1>
            <p
              className="animate-blur-reveal mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed"
              style={{ animationDelay: "190ms" }}
            >
              We hit an unexpected snag while loading this view. Try again or
              jump straight to one of our divisions below.
            </p>

            {error.digest && (
              <p
                className="animate-blur-reveal mt-4 inline-flex items-center rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-mono text-slate-500"
                style={{ animationDelay: "230ms" }}
              >
                Ref: {error.digest}
              </p>
            )}

            <div
              className="animate-blur-reveal mt-7 flex flex-wrap items-center justify-center gap-3"
              style={{ animationDelay: "270ms" }}
            >
              <button
                type="button"
                onClick={reset}
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 hover:scale-103 active:scale-95 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <RotateCcw size={15} aria-hidden="true" />
                <span>Try Again</span>
              </button>
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-medium hover:bg-white hover:border-slate-300 hover:scale-103 active:scale-95 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                <Home size={15} aria-hidden="true" />
                <span>Back to Home</span>
              </Link>
            </div>

            <div
              className="animate-blur-reveal mt-4"
              style={{ animationDelay: "320ms" }}
            >
              <a
                href="mailto:sales@global-tech.in?subject=Website%20Error%20Report"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
              >
                <Mail size={14} aria-hidden="true" />
                <span>Report to sales@global-tech.in</span>
              </a>
            </div>
          </div>

          {/* Equal-height 3-column bento recovery cards matching 404 */}
          <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
            {shortcuts.map((card, idx) => (
              <div
                key={card.href}
                style={{ animationDelay: `${360 + idx * 90}ms` }}
                className="animate-blur-reveal h-full"
              >
                <Link
                  href={card.href}
                  className={`group flex flex-col justify-between h-full gap-6 rounded-3xl p-7 ${card.cardClass} hover:scale-103 hover:shadow-md active:scale-98 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h2
                      className={`text-2xl font-medium leading-tight bg-gradient-to-r ${card.headingClass} bg-clip-text text-transparent max-w-44`}
                    >
                      {card.title}
                    </h2>
                    <span
                      className={`shrink-0 text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${card.badgeClass}`}
                    >
                      {card.badge}
                    </span>
                  </div>
                  <p className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-800">
                    <span>{card.cta}</span>
                    <ArrowRight
                      size={16}
                      className="group-hover:translate-x-1 transition-transform"
                      aria-hidden="true"
                    />
                  </p>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
