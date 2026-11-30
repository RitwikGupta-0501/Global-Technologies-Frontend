"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import ProductCard from "../ProductCard";
import { ProductSchema } from "@/api/models/ProductSchema";

interface BestSellingHardwareProps {
  products: ProductSchema[];
}

export default function BestSellingHardware({ products }: BestSellingHardwareProps) {
  if (!products || products.length === 0) return null;

  return (
    <section className="w-full">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 tracking-tight">
            Best-Selling Hardware
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Top-rated vehicle recording systems and fleet telematics units.
          </p>
        </div>
        <a
          href="#all-hardware"
          className="text-sm font-medium text-green-600 flex items-center gap-1 hover:text-green-700 transition-colors"
        >
          View all Hardware
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
