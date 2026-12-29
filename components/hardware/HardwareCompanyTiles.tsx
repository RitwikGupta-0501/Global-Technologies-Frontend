import React from "react";

const VENDORS = [
  {
    id: "viofo",
    name: "VIOFO",
    tier: "Authorized Direct Partner",
    desc: "Industry-leading 4K Sony STARVIS 2 dashcams & multi-channel surveillance.",
    logo: "/logos/hardware/viofo.png",
  },
  {
    id: "blackvue",
    name: "BlackVue",
    tier: "Official Importer",
    desc: "Cloud-connected LTE dashcams, live fleet remote viewing, and tamper-proof telematics.",
    logo: "/logos/hardware/blackvue.svg",
  },
  {
    id: "thinkware",
    name: "Thinkware",
    tier: "Certified Distributor",
    desc: "Super Night Vision 4.0, integrated ADAS road safety, and thermal sensor protection.",
    logo: "/logos/hardware/thinkware.webp",
  },
  {
    id: "70mai",
    name: "70mai",
    tier: "Authorized Partner",
    desc: "Smart AI vehicle dashcams, interior passenger monitors, and smart parking surveillance.",
    logo: "/logos/hardware/70mai.png",
  },
  {
    id: "sandisk",
    name: "SanDisk",
    tier: "Storage OEM Partner",
    desc: "High-Endurance microSD cards engineered for continuous 24/7 automotive loop recording.",
    logo: "/logos/hardware/sandisk.svg",
  },
  {
    id: "teltonika",
    name: "Teltonika Telematics",
    tier: "Fleet Telematics Partner",
    desc: "AIS-140 certified GPS telematics units, OBD diagnostics, and commercial fleet hardware.",
    logo: "/logos/hardware/teltonika.svg",
  },
];

export default function HardwareCompanyTiles() {
  return (
    <section className="w-full">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 tracking-tight">
          Direct Hardware OEM Partnerships
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Authentic imported vehicle recording systems &amp; fleet hardware
          sourced directly from certified global manufacturers.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        {VENDORS.map((vendor) => (
          <article
            key={vendor.id}
            className="group relative p-6 rounded-2xl bg-white border border-slate-200 hover:bg-slate-50/70 hover:border-green-300 transition-all duration-300"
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
          </article>
        ))}
      </div>
    </section>
  );
}
