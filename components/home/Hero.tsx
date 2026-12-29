"use client";

import { ArrowRightIcon, ChevronRightIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import CategoriesMarquee from "./CategoriesMarquee";

const Hero = () => {
  return (
    <div className="mx-6">
      <div className="flex max-xl:flex-col gap-8 max-w-7xl mx-auto my-10">
        <div className="relative flex-1 flex flex-col bg-green-200 rounded-3xl xl:min-h-100 group overflow-hidden">
          <div className="p-5 sm:p-16 relative z-10">
            <Link
              href="/shop"
              className="inline-flex items-center gap-3 bg-green-300 text-green-700 pr-4 p-1 rounded-full text-xs sm:text-sm"
            >
              <span className="bg-green-600 px-3 py-1 max-sm:ml-1 rounded-full text-white text-xs font-medium">
                B2B
              </span>
              100% GST-Compliant Enterprise Procurement
              <ChevronRightIcon
                className="group-hover:ml-1 transition-all"
                size={16}
              />
            </Link>
            <h1 className="text-3xl sm:text-5xl leading-[1.2] my-3 font-medium bg-gradient-to-r from-slate-700 to-green-700 bg-clip-text text-transparent max-w-xs sm:max-w-md">
              Software you rely on. Hardware built to last.
            </h1>
            <div className="text-slate-800 text-sm font-medium mt-4 sm:mt-8">
              <p>Direct Procurement</p>
              <p className="text-3xl font-semibold">Instant &amp; Quoted</p>
            </div>
            <Link
              href="/shop"
              className="inline-block bg-slate-800 text-white text-sm py-3 px-8 sm:py-4 sm:px-10 mt-4 sm:mt-8 rounded-md hover:bg-slate-900 hover:scale-103 active:scale-95 transition"
            >
              EXPLORE CATALOG
            </Link>
          </div>
          <Image
            className="sm:absolute bottom-4 right-4 md:right-8 w-full sm:max-w-xs rounded-2xl object-cover shadow-lg border border-white/60"
            src="/hero-showcase.jpg"
            alt="Global-Tech Software and Fleet Hardware Showcase"
            width={420}
            height={320}
            priority
          />
        </div>

        <div className="flex flex-col md:flex-row xl:flex-col gap-5 w-full xl:max-w-sm text-sm text-slate-600">
          <Link
            href="/software"
            className="flex-1 flex items-center justify-between w-full bg-orange-200 rounded-3xl p-6 px-8 group hover:shadow-md transition"
          >
            <div>
              <p className="text-3xl font-medium bg-gradient-to-r from-slate-800 to-[#b45309] bg-clip-text text-transparent max-w-44">
                Software Licenses
              </p>
              <p className="flex items-center gap-1 mt-4 font-medium text-slate-700">
                Browse keys{" "}
                <ArrowRightIcon
                  className="group-hover:ml-2 transition-all"
                  size={18}
                />
              </p>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/70 text-orange-800">
              Instant
            </span>
          </Link>

          <Link
            href="/hardware"
            className="flex-1 flex items-center justify-between w-full bg-blue-200 rounded-3xl p-6 px-8 group hover:shadow-md transition"
          >
            <div>
              <p className="text-3xl font-medium bg-gradient-to-r from-slate-800 to-[#1d4ed8] bg-clip-text text-transparent max-w-44">
                Fleet Dashcams
              </p>
              <p className="flex items-center gap-1 mt-4 font-medium text-slate-700">
                View hardware{" "}
                <ArrowRightIcon
                  className="group-hover:ml-2 transition-all"
                  size={18}
                />
              </p>
            </div>
            <span className="text-xs font-semibold uppercase tracking-wider px-3 py-1.5 rounded-full bg-white/70 text-blue-800">
              Pan-India
            </span>
          </Link>
        </div>
      </div>
      <CategoriesMarquee />
    </div>
  );
};

export default Hero;
