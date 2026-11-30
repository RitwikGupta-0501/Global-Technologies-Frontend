"use client";

import React from "react";
import Link from "next/link";

const categories = [
  "Microsoft 365",
  "Autodesk CAD",
  "Adobe Creative Cloud",
  "4K Fleet Dashcams",
  "JetBrains IDE",
  "Endpoint Security",
  "Dual-Channel GPS",
  "Cloud Backup",
  "VMware & Virtualization",
];

const CategoriesMarquee = () => {
  return (
    <div className="overflow-hidden w-full relative max-w-7xl mx-auto select-none group sm:my-16">
      <div className="absolute left-0 top-0 h-full w-20 z-10 pointer-events-none bg-gradient-to-r from-white to-transparent" />
      <div className="flex min-w-[200%] animate-[marqueeScroll_15s_linear_infinite] sm:animate-[marqueeScroll_40s_linear_infinite] group-hover:[animation-play-state:paused] gap-4">
        {[...categories, ...categories, ...categories].map((cat, index) => (
          <Link
            key={index}
            href={`/shop?search=${encodeURIComponent(cat)}`}
            className="px-5 py-2 bg-slate-100 rounded-lg text-slate-500 text-xs sm:text-sm whitespace-nowrap hover:bg-slate-600 hover:text-white active:scale-95 transition-all duration-300"
          >
            {cat}
          </Link>
        ))}
      </div>
      <div className="absolute right-0 top-0 h-full w-20 md:w-40 z-10 pointer-events-none bg-gradient-to-l from-white to-transparent" />
    </div>
  );
};

export default CategoriesMarquee;
