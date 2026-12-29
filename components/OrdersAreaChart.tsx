"use client";

import React from "react";

interface OrderPoint {
  createdAt: string;
}

export default function OrdersAreaChart({
  allOrders,
}: {
  allOrders: OrderPoint[];
}) {
  const ordersPerDay = allOrders.reduce<Record<string, number>>((acc, order) => {
    const date = new Date(order.createdAt).toISOString().split("T")[0];
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {});

  const chartData = Object.entries(ordersPerDay).map(([date, orders]) => ({
    date,
    orders,
  }));

  const maxOrders = Math.max(1, ...chartData.map((d) => d.orders));

  return (
    <div className="w-full max-w-4xl border border-slate-200 rounded-xl p-5 bg-white text-xs">
      <h3 className="text-base font-medium text-slate-800 mb-4 text-right">
        <span className="text-slate-500">Orders /</span> Day
      </h3>
      {chartData.length === 0 ? (
        <div className="h-48 flex items-center justify-center text-slate-400">
          No order activity yet
        </div>
      ) : (
        <div className="h-52 flex items-end gap-3 pt-4 border-b border-slate-200">
          {chartData.map((d) => {
            const pct = Math.round((d.orders / maxOrders) * 100);
            return (
              <div
                key={d.date}
                className="flex-1 flex flex-col items-center justify-end h-full gap-1"
              >
                <span className="text-[11px] font-medium text-indigo-600">
                  {d.orders}
                </span>
                <div
                  className="w-full max-w-10 bg-indigo-500/80 rounded-t"
                  style={{ height: `${Math.max(10, pct)}%` }}
                />
                <span className="text-[10px] text-slate-400 truncate max-w-full">
                  {d.date}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
