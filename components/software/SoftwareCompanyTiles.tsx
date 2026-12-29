import React from "react";
import Link from "next/link";

const VENDORS = [
  {
    id: "techsmith",
    name: "TechSmith",
    tier: "Exclusive India Distributor",
    desc: "Snagit, Camtasia, and enterprise screen recording suites with direct regional support.",
    logo: "/logos/suppliers/techsmith.svg",
  },
  {
    id: "jetbrains",
    name: "JetBrains",
    tier: "Authorized Reseller",
    desc: "IntelliJ IDEA, PyCharm, WebStorm, ReSharper, and the All Products Pack.",
    logo: "/logos/suppliers/jetbrains.svg",
  },
  {
    id: "docker",
    name: "Docker",
    tier: "Authorized OEM Partner",
    desc: "Docker Business, Team, and Pro subscriptions with corporate GST invoicing.",
    logo: "/logos/suppliers/docker.svg",
  },
  {
    id: "intel",
    name: "Intel",
    tier: "Authorized OEM Partner",
    desc: "Compilers, Parallel Studio, VTune Profiler, and developer toolkits.",
    logo: "/logos/suppliers/intel.svg",
  },
  {
    id: "teamviewer",
    name: "TeamViewer",
    tier: "Authorized OEM Partner",
    desc: "Commercial and enterprise remote access, IT support, and Tensor editions.",
    logo: "/logos/suppliers/teamviewer.svg",
  },
  {
    id: "parallels",
    name: "Parallels",
    tier: "Authorized OEM Partner",
    desc: "Remote Application Server (RAS), Desktop Business, and virtualization suites.",
    logo: "/logos/suppliers/parallels.svg",
  },
];

export default function SoftwareCompanyTiles() {
  return (
    <section className="w-full">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 tracking-tight">
          Direct Publisher Partnerships
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Authentic commercial licenses sourced directly from global OEMs.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {VENDORS.map((vendor) => (
          <Link
            key={vendor.id}
            href={`/partners?oem=${encodeURIComponent(vendor.name)}#oem-directory`}
            className="group relative p-6 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50/70 hover:border-green-300 transition-all duration-300 block"
          >
            <div className="flex items-start justify-between gap-3 mb-5">
              <div className="h-9 flex items-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={vendor.logo}
                  alt={vendor.name}
                  className="h-7 sm:h-8 w-auto max-w-[140px] object-contain grayscale contrast-125 opacity-85 group-hover:grayscale-0 group-hover:contrast-100 group-hover:opacity-100 transition-[filter,opacity] duration-200"
                />
              </div>
              <span className="shrink-0 text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded bg-slate-100 text-slate-500 font-bold group-hover:text-green-700 group-hover:bg-green-100 transition-colors">
                {vendor.tier}
              </span>
            </div>

            <h3 className="sr-only">{vendor.name}</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {vendor.desc}
            </p>
          </Link>
        ))}
      </div>
    </section>
  );
}
