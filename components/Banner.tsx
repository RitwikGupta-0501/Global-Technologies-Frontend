"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Banner() {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="w-full px-6 py-1.5 font-medium text-sm text-white text-center bg-gradient-to-r from-violet-500 via-[#9938CA] to-[#E0724A]">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <p className="truncate">
          100% GST Tax Invoices · Instant Digital License Keys · Pan-India Dashcam Dispatch
        </p>
        <div className="flex items-center space-x-6 shrink-0">
          <Link
            href="/shop"
            className="font-normal text-gray-800 bg-white px-6 py-1.5 rounded-full max-sm:hidden hover:bg-slate-100 transition"
          >
            Browse Catalog
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            type="button"
            aria-label="Dismiss announcement"
            className="font-normal text-white py-2 rounded-full hover:opacity-80 transition"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect
                y="12.532"
                width="17.498"
                height="2.1"
                rx="1.05"
                transform="rotate(-45.74 0 12.532)"
                fill="#fff"
              />
              <rect
                x="12.533"
                y="13.915"
                width="17.498"
                height="2.1"
                rx="1.05"
                transform="rotate(-135.74 12.533 13.915)"
                fill="#fff"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
