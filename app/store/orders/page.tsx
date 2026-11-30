"use client";

import React from "react";

export default function StoreOrdersPage() {
  return (
    <div className="text-slate-500">
      <h1 className="text-2xl mb-5">
        Store <span className="text-slate-800 font-medium">Orders</span>
      </h1>
      <p className="text-sm text-slate-400">
        Connect backend vendor orders endpoint to view and update order status.
      </p>
    </div>
  );
}
