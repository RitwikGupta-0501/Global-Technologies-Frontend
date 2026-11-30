import React from "react";
import { KeyRound, FileCheck2, Truck } from "lucide-react";
import Title from "../Title";

const specsData = [
  {
    title: "Instant License Keys",
    description:
      "Authorized digital keys and enterprise entitlements delivered immediately upon payment confirmation.",
    icon: KeyRound,
    accent: "#05DF72",
  },
  {
    title: "100% GST Invoices",
    description:
      "Fully compliant Indian B2B tax invoices with your company GSTIN for seamless input tax credit.",
    icon: FileCheck2,
    accent: "#FF8904",
  },
  {
    title: "Pan-India Insured Dispatch",
    description:
      "Tracked express shipping for fleet dashcams and hardware across all Indian states and territories.",
    icon: Truck,
    accent: "#A684FF",
  },
];

const OurSpec = () => {
  return (
    <div className="px-6 my-20 max-w-6xl mx-auto">
      <Title
        visibleButton={false}
        title="Our Specifications"
        description="Built for Indian enterprises, IT teams, and fleet operators — combining instant digital fulfillment with compliant B2B billing."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 gap-y-10 mt-20">
        {specsData.map((spec, index) => {
          const Icon = spec.icon;
          return (
            <div
              key={index}
              className="relative h-44 px-8 flex flex-col items-center justify-center w-full text-center border rounded-lg group"
              style={{
                backgroundColor: `${spec.accent}10`,
                borderColor: `${spec.accent}30`,
              }}
            >
              <h3 className="text-slate-800 font-medium">{spec.title}</h3>
              <p className="text-sm text-slate-600 mt-3">{spec.description}</p>
              <div
                className="absolute -top-5 text-white size-10 flex items-center justify-center rounded-md group-hover:scale-105 transition"
                style={{ backgroundColor: spec.accent }}
              >
                <Icon size={20} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OurSpec;
