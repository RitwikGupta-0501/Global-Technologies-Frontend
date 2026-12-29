"use client";

import { useState, useMemo } from "react";
import {
  Check,
  ChevronDown,
  ChevronsUpDown,
  ChevronUp,
  RotateCcw,
  SearchX,
  SlidersHorizontal,
} from "lucide-react";
import ProductCard from "../ProductCard";
import { ProductSchema } from "@/api/models/ProductSchema";

interface ProductGridProps {
  products: ProductSchema[];
  initialCategory?: string;
  hideCategoryFilter?: boolean;
}

export default function ProductGrid({ products, initialCategory = "All Products", hideCategoryFilter = false }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState<string>("All Brands");
  const [userPrice, setUserPrice] = useState<number | null>(null);
  const [selectedType, setSelectedType] = useState<string>("All Types");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<string>("featured");

  const { maxAvailablePrice, categories, brands, types } = useMemo(() => {
    let max = 0;
    const cats = new Set<string>();
    const brnds = new Set<string>();
    const typs = new Set<string>();

    products.forEach((p) => {
      const price = Number(p.price);
      if (price && price > max) max = price;
      
      if (p.category) cats.add(p.category);
      if (p.features && p.features.length > 0) {
        brnds.add(p.features[0]); // Mocking brand as the first feature
      }
      if (p.type) typs.add(p.type);
    });

    return {
      maxAvailablePrice: max,
      categories: ["All Products", ...Array.from(cats)],
      brands: ["All Brands", ...Array.from(brnds)],
      types: ["All Types", ...Array.from(typs)],
    };
  }, [products]);

  const currentMaxPrice = userPrice !== null ? userPrice : maxAvailablePrice;

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((p) => {
      const pPrice = Number(p.price) || 0;
      if (
        selectedCategory !== "All Products" &&
        p.category?.toLowerCase() !== selectedCategory.toLowerCase()
      ) {
        return false;
      }
      if (selectedBrand !== "All Brands" && p.features?.[0] !== selectedBrand) return false;
      if (selectedType !== "All Types" && p.type !== selectedType) return false;
      if (p.price_type !== "quote" && pPrice > currentMaxPrice) return false;
      return true;
    });

    if (sortBy === "price_asc") {
      return [...filtered].sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    } else if (sortBy === "price_desc") {
      return [...filtered].sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    } else if (sortBy === "name_asc") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }
    return filtered;
  }, [products, selectedCategory, selectedBrand, selectedType, currentMaxPrice, sortBy]);

  const activeFilterCount =
    (!hideCategoryFilter && selectedCategory !== "All Products" ? 1 : 0) +
    (selectedBrand !== "All Brands" ? 1 : 0) +
    (selectedType !== "All Types" ? 1 : 0) +
    (userPrice !== null && userPrice < maxAvailablePrice ? 1 : 0);

  const resetFilters = () => {
    setSelectedCategory(initialCategory);
    setSelectedBrand("All Brands");
    setSelectedType("All Types");
    setUserPrice(null);
  };

  const filterContent = (
    <div className="space-y-8">
      {!hideCategoryFilter && categories.length > 1 && (
        <div>
          <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
            Category
          </h4>
          <div className="space-y-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedBrand("All Brands");
                }}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all text-left cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-slate-800 text-white font-bold"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <span>{cat}</span>
                {selectedCategory === cat && <Check size={16} aria-hidden="true" />}
              </button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
          Brand / Feature
        </h4>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          {brands.map((b) => (
            <label key={b} className="flex items-center gap-3 py-1 px-1 cursor-pointer group rounded-lg hover:bg-slate-100 transition-colors">
              <input
                type="radio"
                name="brand"
                value={b}
                checked={selectedBrand === b}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="w-4 h-4 text-green-600 border-slate-300 focus:ring-green-500 accent-green-600"
              />
              <span className="text-xs font-semibold text-slate-600 group-hover:text-green-700 transition-colors">
                {b}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
          Maximum Price: ₹{currentMaxPrice.toLocaleString("en-IN")}
        </h4>
        <div className="pt-2">
          <input
            type="range"
            min="0"
            max={maxAvailablePrice}
            step={Math.max(1, Math.floor(maxAvailablePrice / 100))}
            value={currentMaxPrice}
            onChange={(e) => setUserPrice(Number(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-green-600"
          />
          <div className="flex justify-between text-[11px] text-slate-500 mt-2 font-mono">
            <span>₹0</span>
            <span>₹{maxAvailablePrice.toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={resetFilters}
          className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <RotateCcw size={15} aria-hidden="true" />
          <span>Reset Filters</span>
        </button>
      )}
    </div>
  );

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
        <div className="w-full sm:w-auto lg:hidden">
          <button
            onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            className="w-full flex items-center justify-between px-4 py-3 bg-white border border-slate-200 rounded-2xl shadow-sm font-bold text-xs text-slate-800 cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <SlidersHorizontal size={16} className="text-green-600" aria-hidden="true" />
              <span>Filter Catalog</span>
              {activeFilterCount > (initialCategory !== "All Products" ? 1 : 0) && (
                <span className="bg-green-600 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                  {activeFilterCount - (initialCategory !== "All Products" ? 1 : 0)}
                </span>
              )}
            </span>
            {isMobileFilterOpen ? (
              <ChevronUp size={18} aria-hidden="true" />
            ) : (
              <ChevronDown size={18} aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="w-full sm:w-auto flex items-center gap-3 ml-auto">
          <label htmlFor="sort-products" className="text-xs font-bold text-slate-600 hidden sm:block">
            Sort by:
          </label>
          <div className="relative w-full sm:w-48">
            <select
              id="sort-products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full appearance-none bg-white border border-slate-200 text-slate-800 text-xs font-semibold rounded-2xl px-4 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-600 transition-all cursor-pointer shadow-sm"
            >
              <option value="featured">Featured / Recommended</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name_asc">Name: A to Z</option>
            </select>
            <ChevronsUpDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="lg:hidden mb-6">
        {isMobileFilterOpen && (
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm animate-in fade-in duration-200">
            {filterContent}
          </div>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-10">
        <aside className="hidden lg:block w-64 shrink-0">
          <div className="sticky top-8 bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
            <h3 className="font-bold text-slate-800 text-base mb-6 tracking-tight flex items-center justify-between">
              <span>Filters</span>
              {activeFilterCount > (initialCategory !== "All Products" ? 1 : 0) && (
                <span className="text-[11px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                  {activeFilterCount - (initialCategory !== "All Products" ? 1 : 0)} active
                </span>
              )}
            </h3>
            {filterContent}
          </div>
        </aside>

        <div className="flex-1">
          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))
            ) : (
              <div className="col-span-full py-16 px-6 text-center bg-white rounded-3xl border border-slate-200 flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mb-3">
                  <SearchX size={24} aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold text-slate-800 mb-1">No products match your criteria</h3>
                <p className="text-xs text-slate-500 max-w-sm mb-4">
                  We couldn&apos;t find any inventory matching your exact filters. Adjust your criteria or clear filters to view the full catalog.
                </p>
                <button
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-slate-800 text-white text-xs font-bold hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  <RotateCcw size={15} aria-hidden="true" />
                  <span>Reset All Filters</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
