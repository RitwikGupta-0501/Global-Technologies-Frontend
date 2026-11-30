"use client";

import React from "react";
import Link from "next/link";
import { Check } from "lucide-react";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import FeatureDisabledFallback from "~/components/FeatureDisabledFallback";
import { FeatureGate } from "~/context/FeatureGateContext";

const plans = [
  {
    name: "Standard Seller",
    price: "₹0 / mo",
    description: "Essential listing tools for authorized resellers.",
    features: ["Up to 25 SKUs", "GST Invoice Generation", "Standard Support"],
  },
  {
    name: "Plus Enterprise",
    price: "₹2,499 / mo",
    description: "Priority placement, bulk CSV import, and dedicated account SLA.",
    features: [
      "Unlimited SKUs",
      "Featured Storefront Badge",
      "Automated RFQ Routing",
    ],
  },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main id="store" className="bg-white min-h-[70vh]">
        <FeatureGate
          flag="multi_vendor"
          fallback={
            <FeatureDisabledFallback
              title="Seller Pricing Disabled"
              description="Multi-vendor subscription plans are currently disabled."
            />
          }
        >
          <div className="mx-auto max-w-4xl px-6 py-16">
            <h1 className="text-3xl font-semibold text-slate-800 text-center">
              Seller Membership Plans
            </h1>
            <p className="text-sm text-slate-500 text-center mt-2">
              Choose a plan to sell software licenses and hardware on Global-Tech.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
              {plans.map((plan) => (
                <div
                  key={plan.name}
                  className="border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <h2 className="text-xl font-semibold text-slate-800">
                      {plan.name}
                    </h2>
                    <p className="text-3xl font-semibold text-slate-900 mt-3">
                      {plan.price}
                    </p>
                    <p className="text-sm text-slate-500 mt-2">
                      {plan.description}
                    </p>
                    <ul className="mt-5 space-y-2 text-sm text-slate-600">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2">
                          <Check size={16} className="text-green-600" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/create-store"
                    className="mt-8 block text-center bg-slate-800 text-white py-2.5 rounded-lg text-sm font-medium hover:bg-slate-900 transition"
                  >
                    Get Started
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </FeatureGate>
      </main>
      <Footer />
    </>
  );
}
