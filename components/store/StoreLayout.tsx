"use client";

import React from "react";
import StoreNavbar from "./StoreNavbar";
import StoreSidebar from "./StoreSidebar";
import FeatureDisabledFallback from "../FeatureDisabledFallback";
import { FeatureGate } from "~/context/FeatureGateContext";
import { useAuth } from "~/context/AuthContext";
import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

const StoreLayout = ({ children }: { children: React.ReactNode }) => {
  const { user, isLoading } = useAuth();

  return (
    <FeatureGate
      flag="multi_vendor"
      fallback={
        <FeatureDisabledFallback
          title="Seller Portal Disabled"
          description="Multi-vendor seller management is currently disabled by the administrator."
        />
      }
    >
      {isLoading ? null : user ? (
        <div className="flex flex-col h-screen bg-white">
          <StoreNavbar />
          <div className="flex flex-1 items-start h-full overflow-y-scroll no-scrollbar">
            <StoreSidebar
              storeInfo={{
                name: user.company_name || user.first_name || "Seller Store",
              }}
            />
            <div className="flex-1 h-full p-5 lg:pl-12 lg:pt-10 overflow-y-scroll">
              {children}
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-screen flex flex-col items-center justify-center text-center px-6">
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-600">
            Sign in required to access Seller Portal
          </h1>
          <Link
            href="/auth?redirect=/store"
            className="bg-slate-800 text-white flex items-center gap-2 mt-6 py-2.5 px-6 text-sm rounded-full"
          >
            Sign In <ArrowRightIcon size={16} />
          </Link>
        </div>
      )}
    </FeatureGate>
  );
};

export default StoreLayout;
