"use client";

import React from "react";
import Link from "next/link";
import { Lock } from "lucide-react";

export default function FeatureDisabledFallback({
  title = "Feature Not Enabled",
  description = "This module is currently disabled by the site administrator.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 py-16">
      <div className="size-14 rounded-full bg-slate-100 text-slate-500 flex items-center justify-center mb-4">
        <Lock size={24} />
      </div>
      <h1 className="text-2xl sm:text-3xl font-semibold text-slate-800">
        {title}
      </h1>
      <p className="text-sm text-slate-500 mt-2 max-w-md">{description}</p>
      <Link
        href="/"
        className="mt-6 px-6 py-2.5 bg-slate-800 text-white text-sm rounded-md hover:bg-slate-900 transition"
      >
        Return Home
      </Link>
    </div>
  );
}
