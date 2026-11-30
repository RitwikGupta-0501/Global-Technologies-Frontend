"use client";

import React from "react";
import {
  CircleDollarSignIcon,
  ShoppingBasketIcon,
  StarIcon,
  TagsIcon,
} from "lucide-react";

export default function StoreDashboardPage() {
  const cards = [
    { title: "Total Products", value: "0", icon: ShoppingBasketIcon },
    { title: "Total Earnings", value: "₹0", icon: CircleDollarSignIcon },
    { title: "Total Orders", value: "0", icon: TagsIcon },
    { title: "Total Ratings", value: "0", icon: StarIcon },
  ];

  return (
    <div className="text-slate-500 mb-20">
      <h1 className="text-2xl">
        Seller <span className="text-slate-800 font-medium">Dashboard</span>
      </h1>
      <div className="flex flex-wrap gap-5 my-8">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="flex items-center gap-10 border border-slate-200 p-4 px-6 rounded-lg"
            >
              <div className="flex flex-col gap-2 text-xs">
                <p>{card.title}</p>
                <b className="text-2xl font-medium text-slate-700">
                  {card.value}
                </b>
              </div>
              <Icon
                size={44}
                className="p-2.5 text-slate-400 bg-slate-100 rounded-full"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
