"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Home, Search } from "lucide-react";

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

export default function NotFoundExperience() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/shop?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/shop");
    }
  };

  return (
    <main id="store" className="bg-white px-6 py-14 sm:py-20">
      <div className="max-w-6xl mx-auto">
        {/* Blur-reveal hero centerpiece */}
        <div className="text-center max-w-2xl mx-auto">
          <p
            aria-hidden="true"
            className="animate-blur-reveal text-[88px] sm:text-[128px] lg:text-[148px] font-semibold leading-none tracking-tight bg-gradient-to-b from-slate-900 via-slate-700 to-green-600 bg-clip-text text-transparent select-none"
            style={{ animationDelay: "0ms" }}
          >
            404
          </p>

          <h1
            className="animate-blur-reveal mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900"
            style={{ animationDelay: "170ms" }}
          >
            We couldn&apos;t find that page.
          </h1>
          <p
            className="animate-blur-reveal mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed"
            style={{ animationDelay: "230ms" }}
          >
            The link may be outdated or moved. Search our catalog directly or
            jump into one of the divisions below.
          </p>

          {/* Inline search + home action */}
          <form
            onSubmit={handleSearch}
            className="animate-blur-reveal mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-xl mx-auto"
            style={{ animationDelay: "300ms" }}
          >
            <div className="flex-1 flex items-center gap-2.5 h-12 rounded-xl border border-slate-200 bg-slate-50 px-4 focus-within:border-slate-400 focus-within:bg-white transition-colors">
              <Search
                size={16}
                className="text-slate-400 shrink-0"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search JetBrains, TechSmith, dashcams..."
                aria-label="Search products"
                className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-12 px-6 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 hover:scale-103 active:scale-95 transition whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
            >
              Search Catalog
            </button>
          </form>

          <div
            className="animate-blur-reveal mt-4"
            style={{ animationDelay: "350ms" }}
          >
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              <Home size={14} aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>

        {/* 3-column bento recovery cards matching Hero.tsx */}
        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {shortcuts.map((card, idx) => (
            <div
              key={card.href}
              style={{ animationDelay: `${380 + idx * 90}ms` }}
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
  );
}
