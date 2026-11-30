"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Search, ShoppingCart, LogOut, Package } from "lucide-react";
import { useCart } from "~/context/CartContext";
import { useAuth } from "~/context/AuthContext";

const Navbar = () => {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const { cart } = useCart();
  const { user, logout } = useAuth();

  const cartCount = cart.length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = search.trim();
    if (!trimmed) {
      router.push("/shop");
      return;
    }
    router.push(`/shop?search=${encodeURIComponent(trimmed)}`);
  };

  return (
    <nav className="relative bg-white">
      <div className="mx-6">
        <div className="flex items-center justify-between max-w-7xl mx-auto py-4 transition-all">
          <Link href="/" className="relative flex items-center gap-2 shrink-0">
            <Image
              src="/logo.png"
              alt="Global-Tech"
              width={140}
              height={38}
              className="h-9 w-auto object-contain"
              priority
            />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden sm:flex items-center gap-4 lg:gap-8 text-slate-600">
            <Link href="/" className="hover:text-slate-900 transition">
              Home
            </Link>
            <Link href="/shop" className="hover:text-slate-900 transition">
              Shop
            </Link>
            <Link href="/software" className="hover:text-slate-900 transition">
              Software
            </Link>
            <Link href="/hardware" className="hover:text-slate-900 transition">
              Hardware
            </Link>
            <Link href="/about" className="hover:text-slate-900 transition">
              About
            </Link>

            <form
              onSubmit={handleSearch}
              className="hidden xl:flex items-center w-xs text-sm gap-2 bg-slate-100 px-4 py-3 rounded-full"
            >
              <Search size={18} className="text-slate-600 shrink-0" />
              <input
                className="w-full bg-transparent outline-none placeholder-slate-600"
                type="text"
                placeholder="Search products"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                required
              />
            </form>

            <Link
              href="/cart"
              className="relative flex items-center gap-2 text-slate-600 hover:text-slate-900 transition"
            >
              <ShoppingCart size={18} />
              <span>Cart</span>
              <span className="absolute -top-1 left-3 text-[9px] font-semibold text-white bg-slate-600 size-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </Link>

            {user ? (
              <div className="flex items-center gap-3">
                <Link
                  href="/orders"
                  className="flex items-center gap-1.5 px-5 py-2 bg-slate-100 hover:bg-slate-200 transition text-slate-700 rounded-full text-sm font-medium"
                >
                  <Package size={15} />
                  <span>Orders</span>
                </Link>
                <button
                  type="button"
                  onClick={() => logout()}
                  title="Logout"
                  aria-label="Logout"
                  className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-full transition"
                >
                  <LogOut size={18} />
                </button>
              </div>
            ) : (
              <Link
                href="/auth"
                className="px-8 py-2 bg-indigo-500 hover:bg-indigo-600 transition text-white rounded-full"
              >
                Login
              </Link>
            )}
          </div>

          {/* Mobile User Button */}
          <div className="sm:hidden flex items-center gap-3">
            <Link
              href="/cart"
              aria-label="Cart"
              className="relative p-2 text-slate-600"
            >
              <ShoppingCart size={20} />
              <span className="absolute top-0 right-0 text-[9px] font-semibold text-white bg-slate-600 size-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            </Link>
            {user ? (
              <Link
                href="/orders"
                className="px-5 py-1.5 bg-slate-800 hover:bg-slate-900 text-sm transition text-white rounded-full"
              >
                Orders
              </Link>
            ) : (
              <Link
                href="/auth"
                className="px-7 py-1.5 bg-indigo-500 hover:bg-indigo-600 text-sm transition text-white rounded-full"
              >
                Login
              </Link>
            )}
          </div>
        </div>
      </div>
      <hr className="border-gray-300" />
    </nav>
  );
};

export default Navbar;
