import React from "react";
import { AppWindow, Cloud, Code2, Compass, Palette, ShieldCheck } from "lucide-react";

const VENDORS = [
  {
    id: "microsoft",
    name: "Microsoft",
    tier: "Platinum Partner",
    desc: "Windows Server, Office 365, and Azure Enterprise Agreements.",
    Icon: AppWindow,
  },
  {
    id: "jetbrains",
    name: "JetBrains",
    tier: "Authorized Reseller",
    desc: "IntelliJ IDEA, WebStorm, and complete developer packs.",
    Icon: Code2,
  },
  {
    id: "autodesk",
    name: "Autodesk",
    tier: "Gold Partner",
    desc: "AutoCAD, Maya, and professional engineering suites.",
    Icon: Compass,
  },
  {
    id: "kaspersky",
    name: "Kaspersky",
    tier: "Security Partner",
    desc: "Endpoint Security and centralized threat management.",
    Icon: ShieldCheck,
  },
  {
    id: "adobe",
    name: "Adobe",
    tier: "Creative Cloud Partner",
    desc: "Creative Cloud for Enterprise and Document Cloud.",
    Icon: Palette,
  },
  {
    id: "vmware",
    name: "VMware",
    tier: "Enterprise Reseller",
    desc: "vSphere, Workspace ONE, and hybrid cloud infrastructure.",
    Icon: Cloud,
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
        {VENDORS.map((vendor) => {
          const Icon = vendor.Icon;
          return (
            <article
              key={vendor.id}
              className="group relative p-6 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50/70 hover:border-green-300 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-5">
                <div
                  className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 group-hover:border-green-300 group-hover:text-green-700 transition-colors"
                  aria-hidden="true"
                >
                  <Icon size={20} />
                </div>
                <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-1 rounded bg-slate-100 text-slate-500 font-bold group-hover:text-green-700 group-hover:bg-green-100 transition-colors">
                  {vendor.tier}
                </span>
              </div>

              <h3 className="text-lg font-semibold tracking-tight text-slate-800 group-hover:text-green-700 transition-colors">
                {vendor.name}
              </h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                {vendor.desc}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
