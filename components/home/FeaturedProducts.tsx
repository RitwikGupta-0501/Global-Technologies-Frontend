"use client";

import React, { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowRight, Bug } from "lucide-react";
import ProductCard from "../ProductCard";
import { ProductSchema } from "@/api/models/ProductSchema";

type TabId = "featured" | "software" | "hardware";

const TABS: { id: TabId; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "software", label: "Software" },
  { id: "hardware", label: "Hardware" },
];

const IS_DEV = process.env.NODE_ENV !== "production";

const SAMPLE_PRODUCTS: ProductSchema[] = [
  {
    id: 9001,
    name: "JetBrains All Products Pack",
    slug: "jetbrains-all-products-pack-sample",
    description:
      "Commercial annual subscription covering IntelliJ IDEA, PyCharm, WebStorm, and GoLand.",
    price: "28900",
    category: "software",
    type: "software",
    price_type: "fixed",
    rating: 5,
    reviews: 48,
    features: ["Instant key delivery", "Commercial B2B GST invoice"],
    images: ["/placeholder.svg"],
  },
  {
    id: 9002,
    name: "TechSmith Camtasia Enterprise",
    slug: "techsmith-camtasia-enterprise-sample",
    description:
      "Screen recording and video editing suite distributed exclusively in India.",
    price: "24500",
    category: "software",
    type: "software",
    price_type: "fixed",
    rating: 5,
    reviews: 36,
    features: ["Exclusive India distributor", "Volume seat licensing"],
    images: ["/placeholder.svg"],
  },
  {
    id: 9003,
    name: "Docker Business Subscription",
    slug: "docker-business-subscription-sample",
    description:
      "Centralized container management, SSO, and image access control for engineering teams.",
    price: null,
    category: "software",
    type: "software",
    price_type: "quote",
    rating: 5,
    reviews: 29,
    features: ["Multi-seat volume quote", "GSTIN billing included"],
    images: ["/placeholder.svg"],
  },
  {
    id: 9004,
    name: "Parallels Desktop Business",
    slug: "parallels-desktop-business-sample",
    description:
      "Run Windows and Linux seamlessly on Apple silicon Macs with centralized admin keys.",
    price: "11200",
    category: "software",
    type: "software",
    price_type: "fixed",
    rating: 4,
    reviews: 22,
    features: ["Instant license dispatch", "Enterprise support"],
    images: ["/placeholder.svg"],
  },
  {
    id: 9005,
    name: "4K Dual-Channel Fleet Dashcam",
    slug: "4k-dual-channel-fleet-dashcam-sample",
    description:
      "Imported Korean 4K front + cabin fleet dashcam with GPS logging and parking mode.",
    price: "18900",
    category: "hardware",
    type: "hardware",
    price_type: "fixed",
    rating: 5,
    reviews: 31,
    features: ["Insured Pan-India dispatch", "1-year replacement warranty"],
    images: ["/placeholder.svg"],
  },
  {
    id: 9006,
    name: "SmartBear ReadyAPI License",
    slug: "smartbear-readyapi-license-sample",
    description:
      "Automated API testing, load testing, and mocking platform for enterprise QA teams.",
    price: null,
    category: "software",
    type: "software",
    price_type: "quote",
    rating: 5,
    reviews: 19,
    features: ["Annual enterprise licensing", "Dedicated renewal support"],
    images: ["/placeholder.svg"],
  },
  {
    id: 9007,
    name: "Cloud-Connected LTE Fleet Cam",
    slug: "cloud-connected-lte-fleet-cam-sample",
    description:
      "Real-time remote viewing, geofence alerts, and incident uploads for commercial fleets.",
    price: "26500",
    category: "hardware",
    type: "hardware",
    price_type: "fixed",
    rating: 5,
    reviews: 24,
    features: ["Bulk fleet pricing available", "Pan-India courier shipping"],
    images: ["/placeholder.svg"],
  },
  {
    id: 9008,
    name: "Heavy-Duty Commercial Rear Cam",
    slug: "heavy-duty-commercial-rear-cam-sample",
    description:
      "Weather-sealed wide-angle auxiliary dashcam built for trucks, buses, and logistics fleets.",
    price: null,
    category: "hardware",
    type: "hardware",
    price_type: "quote",
    rating: 4,
    reviews: 15,
    features: ["IP67 enclosure", "Volume fleet quotes"],
    images: ["/placeholder.svg"],
  },
];

const subscribeNoop = () => () => {};
const getDebugQuerySnapshot = () =>
  new URLSearchParams(window.location.search).get("debug") === "1";
const getDebugQueryServerSnapshot = () => false;

const FeaturedProducts = ({ products }: { products: ProductSchema[] }) => {
  const [activeTab, setActiveTab] = useState<TabId>("featured");
  const debugQueryParam = useSyncExternalStore(
    subscribeNoop,
    getDebugQuerySnapshot,
    getDebugQueryServerSnapshot
  );
  const [debugToggle, setDebugToggle] = useState<boolean | null>(null);

  const canShowDebugToggle = IS_DEV || debugQueryParam;
  const debugMode =
    canShowDebugToggle &&
    (debugToggle !== null
      ? debugToggle
      : debugQueryParam || products.length === 0);

  const displayPool = useMemo(() => {
    const seen = new Set<number>();
    const dedupedReal = products.filter((item) => {
      if (seen.has(item.id)) return false;
      seen.add(item.id);
      return true;
    });

    const combined = debugMode
      ? [...dedupedReal, ...SAMPLE_PRODUCTS]
      : dedupedReal;

    return combined.sort(
      (a, b) => Number(b.reviews || 0) - Number(a.reviews || 0)
    );
  }, [products, debugMode]);

  const filteredItems = useMemo(() => {
    if (activeTab === "featured") {
      return displayPool.slice(0, 8);
    }

    return displayPool
      .filter((item) => {
        const haystack = `${item.category} ${item.type}`.toLowerCase();
        if (activeTab === "hardware") {
          return (
            haystack.includes("hardware") ||
            haystack.includes("dashcam") ||
            haystack.includes("camera") ||
            haystack.includes("fleet")
          );
        }
        return !haystack.includes("hardware") && !haystack.includes("dashcam");
      })
      .slice(0, 8);
  }, [activeTab, displayPool]);

  const sampleIds = useMemo(
    () => new Set(SAMPLE_PRODUCTS.map((item) => item.id)),
    []
  );

  return (
    <section
      aria-labelledby="featured-products-heading"
      className="px-6 my-24 max-w-6xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2
              id="featured-products-heading"
              className="text-2xl font-semibold text-slate-900"
            >
              Featured Products
            </h2>
            {canShowDebugToggle && (
              <button
                type="button"
                onClick={() => setDebugToggle(!debugMode)}
                aria-pressed={debugMode}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                  debugMode
                    ? "border-amber-300 bg-amber-50 text-amber-800"
                    : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-700"
                }`}
              >
                <Bug size={12} aria-hidden="true" />
                <span>Debug Mode{debugMode ? ": On" : ""}</span>
              </button>
            )}
          </div>
          <p className="text-sm text-slate-600 mt-1.5 max-w-xl">
            Popular commercial software licenses and fleet hardware, ready for
            instant dispatch and GST-compliant invoicing.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div
            role="tablist"
            aria-label="Filter featured products"
            className="inline-flex rounded-lg bg-slate-100 p-1 gap-0.5"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-sm font-medium text-green-600 hover:text-green-700 group transition-colors whitespace-nowrap"
          >
            <span>View catalog</span>
            <ArrowRight
              size={14}
              className="group-hover:translate-x-0.5 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>

      {filteredItems.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((product) => {
            const isSample = sampleIds.has(product.id);
            return (
              <div key={product.id} className="relative">
                {isSample && (
                  <span className="pointer-events-none absolute top-2.5 left-2.5 z-10 rounded-full border border-amber-200 bg-amber-50/95 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-amber-800">
                    Sample
                  </span>
                )}
                <ProductCard product={product} />
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-10 rounded-xl border border-dashed border-slate-200 bg-slate-50/60 py-14 px-6 text-center">
          <p className="text-sm font-medium text-slate-700">
            No {activeTab === "featured" ? "products" : `${activeTab} items`}{" "}
            loaded yet.
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Browse the full catalog or check back once inventory syncs.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 mt-4 px-4 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium hover:bg-slate-800 transition-colors"
          >
            <span>Open Catalog</span>
            <ArrowRight size={13} aria-hidden="true" />
          </Link>
        </div>
      )}
    </section>
  );
};

export default FeaturedProducts;
