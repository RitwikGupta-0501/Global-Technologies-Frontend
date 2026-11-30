"use client";

import { MapPin, Mail, Phone } from "lucide-react";

export interface AdminStoreItem {
  id: string | number;
  name: string;
  username: string;
  status: string;
  description: string;
  address: string;
  contact: string;
  email: string;
  createdAt: string;
  user?: {
    name: string;
    email: string;
  };
}

const StoreInfo = ({ store }: { store: AdminStoreItem }) => {
  return (
    <div className="flex-1 space-y-2 text-xs text-slate-600">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-lg font-semibold text-slate-800">{store.name}</h3>
        <span className="text-xs">@{store.username}</span>
        <span
          className={`text-xs font-semibold px-3 py-0.5 rounded-full ${
            store.status === "pending"
              ? "bg-yellow-100 text-yellow-800"
              : store.status === "rejected"
                ? "bg-red-100 text-red-800"
                : "bg-green-100 text-green-800"
          }`}
        >
          {store.status}
        </span>
      </div>

      <p className="text-slate-600 max-w-2xl">{store.description}</p>
      <p className="flex items-center gap-2">
        <MapPin size={14} /> {store.address}
      </p>
      <p className="flex items-center gap-2">
        <Phone size={14} /> {store.contact}
      </p>
      <p className="flex items-center gap-2">
        <Mail size={14} /> {store.email}
      </p>
    </div>
  );
};

export default StoreInfo;
