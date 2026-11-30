"use client";

import Link from "next/link";
import Image from "next/image";

const StoreNavbar = () => {
  return (
    <div className="flex items-center justify-between px-6 sm:px-12 py-3 border-b border-slate-200 bg-white transition-all">
      <Link href="/" className="relative flex items-center gap-2">
        <Image
          src="/logo.png"
          alt="Global-Tech"
          width={120}
          height={32}
          className="h-8 w-auto object-contain"
        />
        <span className="text-xs font-semibold px-3 py-0.5 rounded-full text-white bg-green-500">
          Store
        </span>
      </Link>
      <div className="flex items-center gap-3 text-sm text-slate-600">
        <p>Seller Portal</p>
      </div>
    </div>
  );
};

export default StoreNavbar;
