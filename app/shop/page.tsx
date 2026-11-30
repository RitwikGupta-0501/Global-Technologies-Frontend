"use client";

import React, { Suspense, useEffect, useState } from "react";
import { MoveLeftIcon } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import ProductCard from "~/components/ProductCard";
import { DefaultService } from "@/api/services/DefaultService";
import { ProductSchema } from "@/api/models/ProductSchema";

function ShopContent() {
  const searchParams = useSearchParams();
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";
  const router = useRouter();

  const [products, setProducts] = useState<ProductSchema[]>([]);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const queryKey = `${category}:${search}`;
  const loading = loadedKey !== queryKey;

  useEffect(() => {
    let active = true;
    DefaultService.productApiListProducts(
      category || undefined,
      undefined,
      undefined,
      search || undefined,
      1,
      50
    )
      .then((res) => {
        if (!active) return;
        setProducts(res.items || []);
      })
      .catch(() => {
        if (active) setProducts([]);
      })
      .finally(() => {
        if (active) setLoadedKey(queryKey);
      });

    return () => {
      active = false;
    };
  }, [search, category, queryKey]);

  return (
    <div className="min-h-[70vh] mx-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 my-6">
          <h1
            onClick={() => router.push("/shop")}
            className="text-2xl text-slate-500 flex items-center gap-2 cursor-pointer"
          >
            {(search || category) && <MoveLeftIcon size={20} />}
            {search ? (
              <>
                Search results for{" "}
                <span className="text-slate-800 font-medium">
                  &ldquo;{search}&rdquo;
                </span>
              </>
            ) : (
              <>
                All <span className="text-slate-700 font-medium">Products</span>
              </>
            )}
          </h1>
          <div className="flex items-center gap-2 text-xs">
            {["", "Software", "Hardware"].map((cat) => (
              <button
                key={cat || "all"}
                type="button"
                onClick={() =>
                  router.push(cat ? `/shop?category=${cat}` : "/shop")
                }
                className={`px-4 py-1.5 rounded-full border transition ${
                  category === cat
                    ? "bg-slate-800 text-white border-slate-800"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat || "All"}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:flex flex-wrap gap-6 xl:gap-12 mb-24">
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="w-full sm:w-60 h-68 bg-slate-100 rounded-lg animate-pulse"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="py-20 text-center text-slate-500">
            <p className="text-lg font-medium text-slate-700">
              No products found
            </p>
            <p className="text-sm mt-1">
              Try clearing your search or browsing all categories.
            </p>
            <button
              type="button"
              onClick={() => router.push("/shop")}
              className="mt-5 px-6 py-2.5 bg-slate-800 text-white text-sm rounded-md hover:bg-slate-900 transition"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:flex flex-wrap gap-6 xl:gap-12 mx-auto mb-32">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <>
      <Navbar />
      <main id="store" className="bg-white">
        <Suspense
          fallback={
            <div className="min-h-[70vh] flex items-center justify-center text-slate-500">
              Loading shop...
            </div>
          }
        >
          <ShopContent />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
