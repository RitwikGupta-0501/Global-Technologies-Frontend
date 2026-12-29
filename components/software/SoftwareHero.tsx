import React from "react";
import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";

const HERO_OEMS = [
  { name: "TechSmith", src: "/logos/suppliers/techsmith.svg" },
  { name: "JetBrains", src: "/logos/suppliers/jetbrains.svg" },
  { name: "Docker", src: "/logos/suppliers/docker.svg" },
  { name: "Intel", src: "/logos/suppliers/intel.svg" },
  { name: "TeamViewer", src: "/logos/suppliers/teamviewer.svg" },
  { name: "AnyDesk", src: "/logos/suppliers/anydesk.svg" },
  { name: "NordLayer", src: "/logos/suppliers/nordlayer.svg" },
  { name: "SmartBear", src: "/logos/suppliers/smartbear.svg" },
  { name: "Parallels", src: "/logos/suppliers/parallels.svg" },
];

export default function SoftwareHero() {
  return (
    <section className="relative w-full pb-16 pt-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left Column: Content */}
          <div className="flex-1 flex flex-col items-start gap-6">
            <span className="px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest rounded-full bg-green-100 text-green-700 border border-green-200">
              Digital Storefront
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-slate-800 tracking-tight leading-tight">
              Enterprise Software &amp; Licensing
            </h1>
            <p className="text-lg text-slate-600 font-normal leading-relaxed max-w-[50ch]">
              Procure professional development tools, productivity suites, and
              cybersecurity licenses instantly — backed by authorized OEM
              sourcing and GST-compliant B2B invoicing.
            </p>
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <a
                href="#all-software"
                className="inline-flex justify-center items-center px-6 py-3 rounded-lg bg-slate-800 text-white text-sm font-medium shadow-sm hover:bg-slate-900 hover:scale-103 active:scale-95 transition-all"
              >
                Browse Full Catalog
              </a>
              <Link
                href="/rfq"
                className="group inline-flex items-center gap-1.5 px-5 py-3 rounded-lg border border-slate-200 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 hover:border-slate-300 transition-colors"
              >
                <span>Request Volume Quote</span>
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </Link>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <Zap size={18} className="text-green-600" aria-hidden="true" />
                Instant Key Delivery
              </div>
            </div>
          </div>

          {/* Right Column: Official OEM logo showcase card */}
          <div className="flex-1 w-full lg:w-auto relative">
            <div
              className="absolute inset-0 bg-green-500/10 rounded-3xl transform translate-x-3 translate-y-3"
              aria-hidden="true"
            />
            <div className="relative rounded-3xl border border-slate-200 bg-slate-50/90 p-6 sm:p-8 shadow-sm">
              <div className="flex items-center justify-between gap-2 mb-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Authorized Publishers
                </p>
                <Link
                  href="/partners"
                  className="text-xs font-medium text-green-700 hover:underline"
                >
                  40+ OEMs &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {HERO_OEMS.map((oem) => (
                  <div
                    key={oem.name}
                    className="h-20 rounded-xl border border-slate-200/80 bg-white px-3 flex items-center justify-center hover:border-slate-300 transition-colors"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={oem.src}
                      alt={oem.name}
                      className="h-7 sm:h-8 w-auto max-w-full object-contain grayscale contrast-125 opacity-80 hover:grayscale-0 hover:contrast-100 hover:opacity-100 transition-[filter,opacity] duration-200"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
