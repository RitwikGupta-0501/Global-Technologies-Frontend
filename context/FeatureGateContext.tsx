"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { OpenAPI } from "@/api/core/OpenAPI";

export interface FeatureFlags {
  coupons: boolean;
  cod_payment: boolean;
  stripe_payment: boolean;
  product_reviews: boolean;
  newsletter: boolean;
  multi_vendor: boolean;
  admin_dashboard: boolean;
}

export const DEFAULT_FEATURE_FLAGS: FeatureFlags = {
  coupons: false,
  cod_payment: false,
  stripe_payment: false,
  product_reviews: false,
  newsletter: false,
  multi_vendor: false,
  admin_dashboard: false,
};

interface FeatureGateContextType {
  flags: FeatureFlags;
  isLoading: boolean;
  isEnabled: (flag: keyof FeatureFlags) => boolean;
}

const FeatureGateContext = createContext<FeatureGateContextType>({
  flags: DEFAULT_FEATURE_FLAGS,
  isLoading: true,
  isEnabled: () => false,
});

export function FeatureGateProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [flags, setFlags] = useState<FeatureFlags>(DEFAULT_FEATURE_FLAGS);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const baseUrl =
      OpenAPI.BASE ||
      process.env.NEXT_PUBLIC_API_URL ||
      "http://127.0.0.1:8000";

    axios
      .get<Partial<FeatureFlags>>(`${baseUrl}/api/features/`)
      .then((res) => {
        if (!active || !res.data) return;
        setFlags({
          coupons: Boolean(res.data.coupons),
          cod_payment: Boolean(res.data.cod_payment),
          stripe_payment: Boolean(res.data.stripe_payment),
          product_reviews: Boolean(res.data.product_reviews),
          newsletter: Boolean(res.data.newsletter),
          multi_vendor: Boolean(res.data.multi_vendor),
          admin_dashboard: Boolean(res.data.admin_dashboard),
        });
      })
      .catch(() => {
        // Safe false defaults if endpoint is unreachable
        if (active) setFlags(DEFAULT_FEATURE_FLAGS);
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const isEnabled = (flag: keyof FeatureFlags) => Boolean(flags[flag]);

  return (
    <FeatureGateContext.Provider value={{ flags, isLoading, isEnabled }}>
      {children}
    </FeatureGateContext.Provider>
  );
}

export function useFeatureGates() {
  return useContext(FeatureGateContext);
}

export function FeatureGate({
  flag,
  fallback = null,
  children,
}: {
  flag: keyof FeatureFlags;
  fallback?: React.ReactNode;
  children: React.ReactNode;
}) {
  const { flags, isLoading } = useFeatureGates();
  if (isLoading) return null;
  if (!flags[flag]) return <>{fallback}</>;
  return <>{children}</>;
}
