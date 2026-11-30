"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import { FeatureGate } from "~/context/FeatureGateContext";

export default function AdminCouponsPage() {
  const [code, setCode] = useState("");
  const [discount, setDiscount] = useState("");

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    toast.info("Coupon creation endpoint is not connected yet.");
  };

  return (
    <div className="text-slate-500 mb-20 max-w-xl">
      <h1 className="text-2xl">
        Manage <span className="text-slate-800 font-medium">Coupons</span>
      </h1>

      <FeatureGate
        flag="coupons"
        fallback={
          <p className="text-sm text-slate-400 mt-4">
            Enable the &ldquo;coupons&rdquo; feature flag in Django Admin to
            manage discount codes.
          </p>
        }
      >
        <form onSubmit={handleAddCoupon} className="mt-6 space-y-3 text-sm">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Coupon Code"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              required
              className="w-full p-2.5 border border-slate-200 rounded outline-none"
            />
            <input
              type="number"
              placeholder="Discount %"
              min={1}
              max={100}
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              required
              className="w-40 p-2.5 border border-slate-200 rounded outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-slate-800 text-white px-6 py-2 rounded hover:bg-slate-900 transition"
          >
            Add Coupon
          </button>
        </form>
      </FeatureGate>
    </div>
  );
}
