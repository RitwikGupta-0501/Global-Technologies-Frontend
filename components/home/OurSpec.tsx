import React from "react";
import { KeyRound, FileCheck2, Truck } from "lucide-react";
import Title from "../Title";

const specsData = [
  {
    title: "Instant License Keys",
    description:
      "Authorized digital keys and enterprise entitlements delivered immediately upon payment confirmation.",
    icon: KeyRound,
    iconStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    hoverBorder: "hover:border-emerald-200",
  },
  {
    title: "100% GST Invoices",
    description:
      "Fully compliant Indian B2B tax invoices with your company GSTIN for seamless input tax credit.",
    icon: FileCheck2,
    iconStyle: "bg-amber-50 text-amber-700 border-amber-200/70",
    hoverBorder: "hover:border-amber-200",
  },
  {
    title: "Pan-India Insured Dispatch",
    description:
      "Tracked express shipping for fleet dashcams and hardware across all Indian states and territories.",
    icon: Truck,
    iconStyle: "bg-blue-50 text-blue-700 border-blue-200/70",
    hoverBorder: "hover:border-blue-200",
  },
];

const OurSpec = () => {
  return (
    <section
      aria-labelledby="specs-heading"
      className="px-6 my-20 max-w-6xl mx-auto"
    >
      <Title
        visibleButton={false}
        title="Why Procure With Global-Tech"
        description="Built for Indian enterprises, IT teams, and fleet operators — combining instant digital fulfillment with compliant B2B billing."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {specsData.map((spec) => {
          const Icon = spec.icon;
          return (
            <div
              key={spec.title}
              className={`rounded-xl border border-slate-200 bg-white p-6 flex flex-col items-start transition-colors ${spec.hoverBorder}`}
            >
              <div
                className={`h-10 w-10 rounded-lg border flex items-center justify-center ${spec.iconStyle}`}
              >
                <Icon size={18} aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-base font-semibold text-slate-900">
                {spec.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {spec.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default OurSpec;
