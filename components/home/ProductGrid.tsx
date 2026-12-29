"use client";

import { useState, useMemo, useRef, useEffect } from "react";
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

const SORT_OPTIONS = [
  { value: "featured", label: "Featured / Recommended" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "name_asc", label: "Name: A to Z" },
] as const;

export default function ProductGrid({ products, initialCategory = "All Products", hideCategoryFilter = false }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState<string>("All Brands");
  const [userPrice, setUserPrice] = useState<number | null>(null);
  const [selectedType, setSelectedType] = useState<string>("All Types");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState<string>("featured");
  const [prevSortLabel, setPrevSortLabel] = useState<string | null>(null);
  const [sortSwapKey, setSortSwapKey] = useState(0);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [isSortMounted, setIsSortMounted] = useState(false);
  const [sortVisible, setSortVisible] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const [gliderMetrics, setGliderMetrics] = useState<{ y: number; h: number }>({
    y: 0,
    h: 36,
  });
  const [checkPopKey, setCheckPopKey] = useState(0);

  const sortRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<Array<HTMLLIElement | null>>([]);
  const closeTimerRef = useRef<number | null>(null);
  const holdTimerRef = useRef<number | null>(null);
  const swapTimerRef = useRef<number | null>(null);
  const openRafRef = useRef<number | null>(null);

  const currentSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label ||
    "Featured / Recommended";

  const updateHighlight = (idx: number) => {
    setHighlightedIndex(idx);
    const el = rowRefs.current[idx];
    if (el) {
      setGliderMetrics({ y: el.offsetTop, h: el.offsetHeight });
    }
  };

  const openSortMenu = () => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    const currentIdx = Math.max(
      0,
      SORT_OPTIONS.findIndex((o) => o.value === sortBy)
    );
    setHighlightedIndex(currentIdx);
    setIsSortOpen(true);
    setIsSortMounted(true);
    openRafRef.current = window.requestAnimationFrame(() => {
      const el = rowRefs.current[currentIdx];
      if (el) {
        setGliderMetrics({ y: el.offsetTop, h: el.offsetHeight });
      }
      setSortVisible(true);
    });
  };

  const closeSortMenu = () => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
    if (openRafRef.current !== null) {
      window.cancelAnimationFrame(openRafRef.current);
      openRafRef.current = null;
    }
    setIsSortOpen(false);
    setSortVisible(false);
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      setIsSortMounted(false);
      setHighlightedIndex(-1);
      closeTimerRef.current = null;
    }, 210);
  };

  const selectSortOption = (idx: number) => {
    const opt = SORT_OPTIONS[idx];
    if (!opt) return;
    const changed = opt.value !== sortBy;
    updateHighlight(idx);
    if (changed) {
      setPrevSortLabel(currentSortLabel);
      setSortBy(opt.value);
      setSortSwapKey((k) => k + 1);
      setCheckPopKey((k) => k + 1);
      if (swapTimerRef.current !== null) {
        window.clearTimeout(swapTimerRef.current);
      }
      swapTimerRef.current = window.setTimeout(() => {
        setPrevSortLabel(null);
        swapTimerRef.current = null;
      }, 390);
    }
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
    }
    // Brief hold so checkmark pop is visible before unfolding closed
    holdTimerRef.current = window.setTimeout(() => {
      closeSortMenu();
      holdTimerRef.current = null;
    }, 150);
  };

  const toggleSortMenu = () => {
    if (isSortOpen) {
      closeSortMenu();
    } else {
      openSortMenu();
    }
  };

  useEffect(() => {
    return () => {
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
      if (holdTimerRef.current !== null) window.clearTimeout(holdTimerRef.current);
      if (swapTimerRef.current !== null) window.clearTimeout(swapTimerRef.current);
      if (openRafRef.current !== null) window.cancelAnimationFrame(openRafRef.current);
    };
  }, []);

  useEffect(() => {
    if (!isSortOpen) return;
    const handleOutside = (event: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        closeSortMenu();
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSortMenu();
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        const nextIdx = (highlightedIndex + 1) % SORT_OPTIONS.length;
        updateHighlight(nextIdx);
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        const nextIdx =
          highlightedIndex <= 0 ? SORT_OPTIONS.length - 1 : highlightedIndex - 1;
        updateHighlight(nextIdx);
      } else if (event.key === "Enter" && highlightedIndex >= 0) {
        event.preventDefault();
        selectSortOption(highlightedIndex);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  });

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
          <span
            id="sort-products-label"
            className="text-xs font-semibold text-slate-500 whitespace-nowrap hidden sm:block"
          >
            Sort by:
          </span>
          <div ref={sortRef} className="relative w-full sm:w-auto sm:min-w-[232px]">
            <button
              type="button"
              aria-haspopup="listbox"
              aria-expanded={isSortOpen}
              aria-labelledby="sort-products-label sort-products-button"
              id="sort-products-button"
              onClick={toggleSortMenu}
              className="w-full h-10 flex items-center justify-between gap-3 bg-white border border-slate-200 hover:border-slate-300 text-slate-800 text-xs sm:text-sm font-medium rounded-xl px-4 focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-600 transition-all cursor-pointer shadow-xs whitespace-nowrap"
            >
              <span className="relative flex-1 h-5 overflow-hidden text-left">
                {prevSortLabel && (
                  <span
                    key={`out-${sortSwapKey}`}
                    aria-hidden="true"
                    className="animate-combobox-value-out absolute inset-0 flex items-center whitespace-nowrap"
                  >
                    {prevSortLabel}
                  </span>
                )}
                <span
                  key={`in-${sortSwapKey}`}
                  className={`absolute inset-0 flex items-center whitespace-nowrap ${
                    sortSwapKey > 0 ? "animate-combobox-value-in" : ""
                  }`}
                >
                  {currentSortLabel}
                </span>
              </span>
              <ChevronsUpDown
                size={15}
                className="text-slate-400 shrink-0"
                aria-hidden="true"
              />
            </button>

            {isSortMounted && (
              <div
                style={{
                  transformOrigin: "top center",
                  transform: sortVisible
                    ? "translateY(0px) scaleY(1)"
                    : "translateY(-6px) scaleY(0.88)",
                  opacity: sortVisible ? 1 : 0,
                  transition: sortVisible
                    ? "transform 160ms cubic-bezier(0.215, 0.61, 0.355, 1), opacity 110ms cubic-bezier(0.215, 0.61, 0.355, 1)"
                    : "transform 200ms cubic-bezier(0.215, 0.61, 0.355, 1), opacity 180ms cubic-bezier(0.215, 0.61, 0.355, 1)",
                }}
                className="absolute right-0 mt-1.5 w-full min-w-[232px] rounded-xl bg-white/95 backdrop-blur-xl ring-1 ring-slate-900/10 p-1.5 shadow-xl z-30 will-change-[transform,opacity] motion-reduce:transition-none"
              >
                <ul
                  role="listbox"
                  aria-labelledby="sort-products-label"
                  className="relative isolate"
                >
                  {/* Shared measured gliding hover/active highlight layer */}
                  {highlightedIndex >= 0 && (
                    <span
                      aria-hidden="true"
                      style={{
                        height: `${gliderMetrics.h}px`,
                        transform: `translateY(${gliderMetrics.y}px)`,
                        transition:
                          "transform 190ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease",
                      }}
                      className="pointer-events-none absolute top-0 left-0 right-0 -z-10 rounded-lg bg-slate-100 motion-reduce:transition-none"
                    />
                  )}

                  {SORT_OPTIONS.map((opt, idx) => {
                    const selected = sortBy === opt.value;
                    return (
                      <li
                        key={opt.value}
                        ref={(node) => {
                          rowRefs.current[idx] = node;
                        }}
                        role="option"
                        aria-selected={selected}
                        style={
                          {
                            "--item-x": `${2 + idx * 4}px`,
                            animationDelay: `${30 + idx * 55}ms`,
                          } as React.CSSProperties
                        }
                        className="animate-combobox-item-in"
                      >
                        <button
                          type="button"
                          onMouseEnter={() => updateHighlight(idx)}
                          onFocus={() => updateHighlight(idx)}
                          onClick={() => selectSortOption(idx)}
                          className={`w-full h-9 flex items-center justify-between gap-3 px-3 rounded-lg text-left text-xs sm:text-sm bg-transparent transition-colors cursor-pointer whitespace-nowrap ${
                            selected
                              ? "text-green-700 font-medium"
                              : "text-slate-700"
                          }`}
                        >
                          <span>{opt.label}</span>
                          {selected && (
                            <Check
                              key={`check-${checkPopKey}`}
                              size={14}
                              className="animate-combobox-check-pop text-green-600 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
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
