"use client";

import React from "react";
import { useParams } from "next/navigation";
import { MailIcon, MapPinIcon } from "lucide-react";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import FeatureDisabledFallback from "~/components/FeatureDisabledFallback";
import { FeatureGate } from "~/context/FeatureGateContext";

function StoreShopContent() {
  const params = useParams();
  const username = String(params?.username || "store");

  return (
    <div className="min-h-[70vh] mx-6">
      <div className="max-w-7xl mx-auto bg-slate-50 rounded-xl p-6 md:p-10 mt-6 flex flex-col md:flex-row items-center gap-6 border border-slate-200">
        <div className="size-24 rounded-lg bg-slate-200 flex items-center justify-center text-2xl font-semibold text-slate-600 uppercase">
          {username.slice(0, 2)}
        </div>
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-semibold text-slate-800 capitalize">
            {username} Store
          </h1>
          <p className="text-sm text-slate-600 mt-2 max-w-lg">
            Authorized multi-vendor storefront profile. Connect backend store
            catalog endpoint to display vendor-specific products.
          </p>
          <div className="space-y-1.5 text-sm text-slate-500 mt-4">
            <div className="flex items-center justify-center md:justify-start">
              <MapPinIcon className="w-4 h-4 text-gray-500 mr-2" />
              <span>India</span>
            </div>
            <div className="flex items-center justify-center md:justify-start">
              <MailIcon className="w-4 h-4 text-gray-500 mr-2" />
              <span>{username}@global-tech.in</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StoreShopPage() {
  return (
    <>
      <Navbar />
      <main id="store" className="bg-white">
        <FeatureGate
          flag="multi_vendor"
          fallback={
            <FeatureDisabledFallback
              title="Vendor Storefronts Disabled"
              description="Multi-vendor storefront pages are currently disabled."
            />
          }
        >
          <StoreShopContent />
        </FeatureGate>
      </main>
      <Footer />
    </>
  );
}
