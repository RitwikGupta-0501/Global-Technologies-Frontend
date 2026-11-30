"use client";

import { usePathname } from "next/navigation";
import {
  HomeIcon,
  ShieldCheckIcon,
  StoreIcon,
  TicketPercentIcon,
} from "lucide-react";
import Link from "next/link";

const AdminSidebar = () => {
  const pathname = usePathname();

  const sidebarLinks = [
    { name: "Dashboard", href: "/admin", icon: HomeIcon },
    { name: "Stores", href: "/admin/stores", icon: StoreIcon },
    { name: "Approve Store", href: "/admin/approve", icon: ShieldCheckIcon },
    { name: "Coupons", href: "/admin/coupons", icon: TicketPercentIcon },
  ];

  return (
    <div className="inline-flex h-full flex-col gap-5 border-r border-slate-200 sm:min-w-60 bg-white">
      <div className="flex flex-col gap-2 justify-center items-center pt-8 max-sm:hidden">
        <div className="size-14 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-semibold text-slate-600">
          GT
        </div>
        <p className="text-slate-700 font-medium text-sm">Global-Tech Admin</p>
      </div>

      <div className="max-sm:mt-6">
        {sidebarLinks.map((link) => {
          const Icon = link.icon;
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`relative flex items-center gap-3 text-slate-500 hover:bg-slate-50 p-2.5 px-5 transition ${
                active ? "bg-slate-100 sm:text-slate-800 font-medium" : ""
              }`}
            >
              <Icon size={18} />
              <p className="max-sm:hidden text-sm">{link.name}</p>
              {active && (
                <span className="absolute bg-green-500 right-0 top-1.5 bottom-1.5 w-1 sm:w-1.5 rounded-l" />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default AdminSidebar;
