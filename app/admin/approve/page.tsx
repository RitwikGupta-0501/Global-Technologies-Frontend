"use client";

import React from "react";

export default function AdminApprovePage() {
  return (
    <div className="text-slate-500 mb-20">
      <h1 className="text-2xl">
        Approve <span className="text-slate-800 font-medium">Stores</span>
      </h1>
      <p className="text-sm text-slate-400 mt-4">
        Connect backend store approval endpoint to review pending vendor
        applications.
      </p>
    </div>
  );
}
