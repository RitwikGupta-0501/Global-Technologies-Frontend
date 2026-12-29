"use client";

import React, { useState, useMemo, useRef } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Building2,
  CheckCircle2,
  Cpu,
  FileText,
  Handshake,
  Receipt,
  Search,
  SearchX,
  Send,
  ShieldCheck,
  X,
} from "lucide-react";
import Image from "next/image";
import { allPartners, BrandItem } from "@/lib/partners-data";
import {
  allOemSuppliers,
  enterpriseClients,
  EnterpriseClient,
  OemSupplier,
} from "@/lib/trust-data";
import { useRequestQuote } from "~/context/RequestQuoteContext";
import { ProductSchema } from "@/api/models/ProductSchema";

export default function PartnersContent() {
  const searchParams = useSearchParams();
  const paramsKey = searchParams.toString();
  const initialCategory = searchParams.get("category");
  const initialBrand = searchParams.get("brand");
  const initialSearch = searchParams.get("search");
  const initialOem = searchParams.get("oem");

  const [prevParamsKey, setPrevParamsKey] = useState(paramsKey);
  const [activeCategory, setActiveCategory] = useState<"all" | "Software" | "Hardware">(
    initialCategory === "Software" || initialCategory === "Hardware"
      ? initialCategory
      : "all"
  );
  const [searchQuery, setSearchQuery] = useState(
    initialSearch ||
      (initialBrand ? allPartners.find((p) => p.id === initialBrand)?.name || "" : "")
  );
  const [oemSearchQuery, setOemSearchQuery] = useState(initialOem || initialSearch || "");

  if (paramsKey !== prevParamsKey) {
    setPrevParamsKey(paramsKey);
    if (initialCategory === "Software" || initialCategory === "Hardware") {
      setActiveCategory(initialCategory);
    } else if (initialCategory === "all") {
      setActiveCategory("all");
    }

    if (initialSearch !== null) {
      setSearchQuery(initialSearch);
    } else if (initialBrand) {
      setSearchQuery(allPartners.find((p) => p.id === initialBrand)?.name || "");
    }

    if (initialOem !== null) {
      setOemSearchQuery(initialOem);
    } else if (initialSearch !== null) {
      setOemSearchQuery(initialSearch);
    }
  }
  const [activeClientSector, setActiveClientSector] = useState<
    "all" | EnterpriseClient["sector"]
  >("all");

  // Partnership form states
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    partnerType: "software_publisher",
    estimatedVolume: "",
    portfolioDescription: "",
  });

  const successStatusRef = useRef<HTMLDivElement>(null);
  const { openQuoteModal } = useRequestQuote();

  const softwareCount = useMemo(() => allPartners.filter((p) => p.category === "Software").length, []);
  const hardwareCount = useMemo(() => allPartners.filter((p) => p.category === "Hardware").length, []);

  const filteredPartners = useMemo(() => {
    return allPartners.filter((brand) => {
      const matchesCategory =
        activeCategory === "all" || brand.category === activeCategory;

      if (!searchQuery.trim()) return matchesCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        brand.name.toLowerCase().includes(q) ||
        brand.desc.toLowerCase().includes(q) ||
        (brand.longDesc && brand.longDesc.toLowerCase().includes(q)) ||
        brand.tier.toLowerCase().includes(q) ||
        brand.popularSolutions.some((s) => s.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const filteredOems = useMemo(() => {
    const q = oemSearchQuery.toLowerCase().trim();
    if (!q) return allOemSuppliers;
    return allOemSuppliers.filter(
      (oem) =>
        oem.name.toLowerCase().includes(q) ||
        oem.products.toLowerCase().includes(q) ||
        oem.tier.toLowerCase().includes(q)
    );
  }, [oemSearchQuery]);

  const filteredClients = useMemo(() => {
    if (activeClientSector === "all") return enterpriseClients;
    return enterpriseClients.filter((c) => c.sector === activeClientSector);
  }, [activeClientSector]);

  const handleQuoteOem = (oem: OemSupplier) => {
    const oemQuoteProduct: ProductSchema = {
      id: 0,
      name: `${oem.name} Commercial Licensing`,
      category: "Software",
      type: oem.tier,
      price_type: "quote",
      slug: oem.id,
      description: `${oem.name} — ${oem.products}`,
      price: "0",
      rating: 5,
      reviews: 0,
      features: [oem.products],
      images: ["/logo.png"],
    };
    openQuoteModal(oemQuoteProduct);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSubmitted(true);
      setTimeout(() => {
        successStatusRef.current?.focus();
      }, 100);
    }, 800);
  };

  const handleQuoteBrand = (brand: BrandItem) => {
    const brandQuoteProduct: ProductSchema = {
      id: 0,
      name: `${brand.name} Commercial Licensing & Volume Procurement`,
      category: brand.category,
      type: brand.tier,
      price_type: "quote",
      slug: brand.id,
      description: brand.longDesc || brand.desc,
      price: "0",
      rating: 5,
      reviews: 0,
      features: brand.popularSolutions,
      images: ["/logo.png"],
    };
    openQuoteModal(brandQuoteProduct);
  };

  return (
    <main id="store" className="w-full pt-10 pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Hero Section */}
        <section className="relative rounded-3xl bg-slate-50 border border-slate-200 p-8 sm:p-12 lg:p-16 overflow-hidden shadow-sm">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-mono font-bold uppercase tracking-wider">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>Serving Since 1994 &middot; TechSmith Exclusive India Distributor</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-semibold text-slate-800 tracking-tight leading-tight">
              Authorized Brand Partners &amp; OEM Directory
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
              Direct commercial agreements with 40+ global enterprise software publishers and automotive telematics hardware manufacturers. Certified volume licensing, authorized national warranty coverage, and dedicated B2B account SLAs.
            </p>

            {/* Fast Jump Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#oem-directory"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-800 text-white font-semibold text-xs sm:text-sm shadow-sm hover:bg-slate-900 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
              >
                <Search size={17} aria-hidden="true" />
                <span>All {allOemSuppliers.length} Software OEMs</span>
              </a>
              <a
                href="#enterprise-clients"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 hover:border-green-600 text-slate-700 hover:text-green-700 bg-white font-semibold text-xs sm:text-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
              >
                <Building2 size={17} aria-hidden="true" />
                <span>{enterpriseClients.length}+ Enterprise Clients</span>
              </a>
              <a
                href="#become-a-partner"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 hover:border-green-600 text-slate-700 hover:text-green-700 bg-white font-semibold text-xs sm:text-sm transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
              >
                <Handshake size={17} aria-hidden="true" />
                <span>Apply to Become a Partner</span>
              </a>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-10 mt-10 border-t border-slate-200">
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold text-green-600 font-mono">40+</div>
              <div className="text-xs text-slate-600 font-medium">Authorized Global OEMs</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold text-slate-800 font-mono">100%</div>
              <div className="text-xs text-slate-600 font-medium">Genuine Publisher Licenses</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold text-orange-600 font-mono">18% ITC</div>
              <div className="text-xs text-slate-600 font-medium">Mandatory GST B2B Invoicing</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl sm:text-3xl font-bold text-slate-800 font-mono">24/7</div>
              <div className="text-xs text-slate-600 font-medium">Corporate SLA &amp; Warranty Hub</div>
            </div>
          </div>
        </section>

        {/* Directory Section */}
        <section id="directory" className="space-y-6 scroll-mt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-800">
                All Authorized Brand Partners
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Explore authorized publishers, cloud CSPs, and telematics hardware importers.
              </p>
            </div>

            {/* Controls: Category Filter Buttons + Search Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {/* Category Filter Group */}
              <div
                role="group"
                aria-label="Filter partners by category"
                className="flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-2xl"
              >
                <button
                  type="button"
                  aria-pressed={activeCategory === "all"}
                  onClick={() => setActiveCategory("all")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 ${
                    activeCategory === "all"
                      ? "bg-slate-800 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white"
                  }`}
                >
                  All ({allPartners.length})
                </button>
                <button
                  type="button"
                  aria-pressed={activeCategory === "Software"}
                  onClick={() => setActiveCategory("Software")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 ${
                    activeCategory === "Software"
                      ? "bg-slate-800 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white"
                  }`}
                >
                  Software ({softwareCount})
                </button>
                <button
                  type="button"
                  aria-pressed={activeCategory === "Hardware"}
                  onClick={() => setActiveCategory("Hardware")}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 ${
                    activeCategory === "Hardware"
                      ? "bg-slate-800 text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white"
                  }`}
                >
                  Telematics ({hardwareCount})
                </button>
              </div>

              {/* Accessible Search Bar */}
              <div className="relative w-full sm:w-72">
                <label htmlFor="partner-search-input" className="sr-only">
                  Search brand partner or product
                </label>
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  id="partner-search-input"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search brand, product, or cert..."
                  className="w-full pl-9 pr-10 py-2.5 text-xs bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-500/20 transition-all"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search input"
                    className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-800 rounded-lg transition-colors cursor-pointer"
                  >
                    <X size={16} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Screen Reader Live Announcement */}
          <div className="sr-only" aria-live="polite" aria-atomic="true">
            {filteredPartners.length} {filteredPartners.length === 1 ? "partner" : "partners"} found
          </div>

          {/* Partners Grid */}
          {filteredPartners.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPartners.map((brand) => (
                <PartnerDirectoryCard
                  key={brand.id}
                  brand={brand}
                  onOpenQuote={() => handleQuoteBrand(brand)}
                />
              ))}
            </div>
          ) : (
            <div className="py-20 px-6 text-center bg-white border border-slate-200 rounded-3xl">
              <SearchX size={40} className="text-slate-400 mb-3 mx-auto" aria-hidden="true" />
              <p className="text-base font-bold text-slate-800">No partners found matching &ldquo;{searchQuery}&rdquo;</p>
              <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                Try clearing your search query or switching between the Software and Telematics categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="mt-4 px-4 py-2.5 text-xs font-semibold text-white bg-slate-800 rounded-xl hover:bg-slate-900 transition-colors cursor-pointer min-h-[44px]"
              >
                Reset Search
              </button>
            </div>
          )}
        </section>

        {/* Complete 41-OEM Software & Tools Supplier Directory */}
        <section id="oem-directory" className="space-y-6 scroll-mt-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-800">
                Complete OEM &amp; Software Supplier Directory ({allOemSuppliers.length})
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Authorized Indian procurement for {allOemSuppliers.length} specialized software publishers &amp; developer toolmakers — and many more on request.
              </p>
            </div>

            <div className="relative w-full sm:w-72">
              <label htmlFor="oem-directory-search" className="sr-only">
                Search OEM suppliers and tools
              </label>
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="oem-directory-search"
                type="search"
                value={oemSearchQuery}
                onChange={(e) => setOemSearchQuery(e.target.value)}
                placeholder="Filter 41 OEMs or tools..."
                className="w-full pl-9 pr-10 py-2.5 text-xs bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-500/20 transition-all"
              />
              {oemSearchQuery && (
                <button
                  type="button"
                  onClick={() => setOemSearchQuery("")}
                  aria-label="Clear OEM filter"
                  className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {filteredOems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredOems.map((oem) => (
                <div
                  key={oem.id}
                  className="bg-white border border-slate-200 hover:border-green-300 rounded-2xl p-4 flex items-center justify-between gap-4 transition-all hover:shadow-sm"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2.5">
                      {oem.logoPath ? (
                        <Image
                          src={oem.logoPath}
                          alt={oem.name}
                          width={110}
                          height={24}
                          unoptimized
                          className="h-6 w-auto max-w-[110px] object-contain"
                        />
                      ) : (
                        <span className="text-sm font-bold text-slate-800 truncate">
                          {oem.name}
                        </span>
                      )}
                      {oem.tier === "Exclusive India Distributor" && (
                        <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded-full bg-green-100 text-green-700 shrink-0">
                          Exclusive
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-600 truncate" title={oem.products}>
                      {oem.products}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuoteOem(oem)}
                    className="shrink-0 px-3 py-2 rounded-xl bg-slate-100 hover:bg-green-100 text-slate-700 hover:text-green-700 text-xs font-semibold transition-colors cursor-pointer min-h-[38px]"
                    aria-label={`Request quote for ${oem.name}`}
                  >
                    Quote
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 px-6 text-center bg-slate-50 border border-slate-200 rounded-2xl">
              <p className="text-sm font-semibold text-slate-800">
                No OEMs matching &ldquo;{oemSearchQuery}&rdquo;
              </p>
              <p className="text-xs text-slate-500 mt-1">
                We source virtually any commercial software license on request.
              </p>
              <button
                type="button"
                onClick={() => setOemSearchQuery("")}
                className="mt-3 px-4 py-2 text-xs font-semibold text-white bg-slate-800 rounded-xl hover:bg-slate-900 transition-colors cursor-pointer"
              >
                Show All {allOemSuppliers.length} OEMs
              </button>
            </div>
          )}
        </section>

        {/* Enterprise, Defence & Academic Clients Section */}
        <section id="enterprise-clients" className="space-y-6 scroll-mt-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-800">
                Enterprise, Defence &amp; Academic Clients ({enterpriseClients.length}+)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">
                Trusted procurement partner for India&apos;s leading technology enterprises, defence organizations, banks, and premier universities.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter clients by sector"
              className="flex flex-wrap items-center gap-1.5"
            >
              {(
                [
                  "all",
                  "Enterprise & IT",
                  "Defence & Government",
                  "Automotive & Industrial",
                  "BFSI & Consulting",
                  "Academic & Research",
                  "Retail & Media",
                ] as const
              ).map((sector) => (
                <button
                  key={sector}
                  type="button"
                  aria-pressed={activeClientSector === sector}
                  onClick={() => setActiveClientSector(sector)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    activeClientSector === sector
                      ? "bg-slate-800 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200"
                  }`}
                >
                  {sector === "all" ? `All (${enterpriseClients.length})` : sector}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {filteredClients.map((client) => (
              <div
                key={client.id}
                className="bg-slate-50/70 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between gap-2.5"
              >
                {client.logoPath ? (
                  <div className="h-8 flex items-center">
                    <Image
                      src={client.logoPath}
                      alt={client.name}
                      width={130}
                      height={28}
                      unoptimized
                      className="h-7 w-auto max-w-[130px] object-contain"
                    />
                  </div>
                ) : (
                  <div className="h-8 flex items-center">
                    <span className="text-sm font-bold text-slate-800 leading-tight">
                      {client.name}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/70">
                  <span className="text-[11px] font-medium text-slate-600 truncate">
                    {client.name}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500 shrink-0">
                    {client.sector.split(" ")[0]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Become a Partner Section */}
        <section
          id="become-a-partner"
          className="scroll-mt-12 rounded-3xl bg-white border border-slate-200 p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Why Partner */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-mono font-bold uppercase tracking-wider">
                <Handshake size={15} aria-hidden="true" />
                <span>OEM Channel Expansion</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-semibold text-slate-800 tracking-tight">
                Partner with Global-Tech
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed">
                Are you an enterprise software ISV or commercial telematics manufacturer looking to expand your certified distribution in India? Global-Tech provides an established B2B commerce network with direct enterprise relationships.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-green-100 text-green-700 flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                    <Building2 size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">500+ Enterprise &amp; Fleet Clients</h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Direct procurement relationships with top IT companies, fleet operators, and logistics networks across India.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                    <Receipt size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">100% Tax &amp; GST Compliance</h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Automated B2B GST e-invoicing, e-way bill generation, and full Input Tax Credit compliance.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5" aria-hidden="true">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">Authorized Warranty &amp; RMA Hub</h3>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Local Indian diagnostic, RMA replacement, and customer service depot support.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Partnership Request Form */}
            <div className="lg:col-span-7 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
              {formSubmitted ? (
                <div
                  ref={successStatusRef}
                  tabIndex={-1}
                  role="status"
                  aria-live="polite"
                  className="py-12 text-center space-y-4 outline-none"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto" aria-hidden="true">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800">Partnership Inquiry Received</h3>
                  <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    Thank you for your interest in partnering with Global-Tech. Our OEM Alliances director will review your submission and contact you within 1 business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormSubmitted(false)}
                    className="mt-4 px-5 py-2.5 text-xs font-semibold text-white bg-slate-800 rounded-xl hover:bg-slate-900 transition-colors cursor-pointer min-h-[44px]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <h3 className="text-lg font-bold text-slate-800">Request Partnership Details</h3>
                    <p className="text-xs text-slate-600">
                      Fill out the information below to connect with our vendor alliance team.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="partner-company-name" className="block text-xs font-semibold text-slate-700 mb-1">
                        Company / Brand Name <span className="text-red-600" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="partner-company-name"
                        name="companyName"
                        type="text"
                        required
                        aria-required="true"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        placeholder="e.g. Acme Tech Solutions"
                        className="w-full px-3 py-2.5 text-xs bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-500/20 transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="partner-contact-name" className="block text-xs font-semibold text-slate-700 mb-1">
                        Contact Person <span className="text-red-600" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="partner-contact-name"
                        name="contactName"
                        type="text"
                        required
                        aria-required="true"
                        value={formData.contactName}
                        onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-3 py-2.5 text-xs bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-500/20 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="partner-email" className="block text-xs font-semibold text-slate-700 mb-1">
                        Corporate Email <span className="text-red-600" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="partner-email"
                        name="email"
                        type="email"
                        required
                        aria-required="true"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="w-full px-3 py-2.5 text-xs bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-500/20 transition-all"
                      />
                    </div>

                    <div>
                      <label htmlFor="partner-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                        Phone / WhatsApp <span className="text-red-600" aria-hidden="true">*</span>
                      </label>
                      <input
                        id="partner-phone"
                        name="phone"
                        type="tel"
                        required
                        aria-required="true"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="w-full px-3 py-2.5 text-xs bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-500/20 transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="partner-category-select" className="block text-xs font-semibold text-slate-700 mb-1">
                        Partnership Category
                      </label>
                      <select
                        id="partner-category-select"
                        name="partnerType"
                        value={formData.partnerType}
                        onChange={(e) => setFormData({ ...formData, partnerType: e.target.value })}
                        className="w-full px-3 py-2.5 text-xs bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-500/20 transition-all"
                      >
                        <option value="software_publisher">Software Publisher / ISV</option>
                        <option value="oem_manufacturer">Telematics &amp; Hardware OEM</option>
                        <option value="fleet_integrator">Fleet Telematics Integrator</option>
                        <option value="corporate_reseller">Authorized Corporate Reseller</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="partner-estimated-volume" className="block text-xs font-semibold text-slate-700 mb-1">
                        Estimated Annual Volume
                      </label>
                      <input
                        id="partner-estimated-volume"
                        name="estimatedVolume"
                        type="text"
                        value={formData.estimatedVolume}
                        onChange={(e) => setFormData({ ...formData, estimatedVolume: e.target.value })}
                        placeholder="e.g. 500+ licenses or 100+ units"
                        className="w-full px-3 py-2.5 text-xs bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-500/20 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="partner-description" className="block text-xs font-semibold text-slate-700 mb-1">
                      Portfolio Details / Distribution Proposal <span className="text-red-600" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="partner-description"
                      name="portfolioDescription"
                      rows={3}
                      required
                      aria-required="true"
                      value={formData.portfolioDescription}
                      onChange={(e) => setFormData({ ...formData, portfolioDescription: e.target.value })}
                      placeholder="Describe your product lineup, current certifications (e.g. AIS-140, CE, FCC), and target distribution scope..."
                      className="w-full px-3 py-2.5 text-xs bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-500/20 transition-all"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 px-4 rounded-xl bg-slate-800 text-white font-bold text-xs sm:text-sm hover:bg-slate-900 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 shadow-sm min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600 focus-visible:ring-offset-2"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                        <span>Submitting Application...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} aria-hidden="true" />
                        <span>Submit Partnership Application</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function PartnerDirectoryCard({
  brand,
  onOpenQuote,
}: {
  brand: BrandItem;
  onOpenQuote: () => void;
}) {
  const isHardware = brand.category === "Hardware";
  const browsePath = `${brand.productPath}?brand=${encodeURIComponent(brand.id)}`;

  return (
    <div className="bg-white border border-slate-200 hover:border-green-300 rounded-2xl p-6 flex flex-col justify-between transition-all duration-200 hover:shadow-md">
      <div className="space-y-4">
        {/* Header: Icon & Category */}
        <div className="flex items-start justify-between">
          <div
            className={`w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center ${
              isHardware ? "text-orange-600" : "text-green-600"
            }`}
            aria-hidden="true"
          >
            {brand.iconType === "symbol" ? (
              isHardware ? <Cpu size={22} /> : <ShieldCheck size={22} />
            ) : (
              brand.iconSvg
            )}
          </div>
          <span
            className={`text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full font-bold ${
              isHardware
                ? "bg-orange-100 text-orange-700"
                : "bg-green-100 text-green-700"
            }`}
          >
            {brand.category}
          </span>
        </div>

        {/* Title & Tier */}
        <div>
          <h3 className="text-lg font-bold text-slate-800">{brand.name}</h3>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 mt-1">
            <span className={`w-2 h-2 rounded-full shrink-0 ${brand.tierDotColor}`} aria-hidden="true" />
            <span>{brand.tier}</span>
          </div>
        </div>

        {/* Long Description */}
        <p className="text-xs text-slate-600 leading-relaxed">
          {brand.longDesc || brand.desc}
        </p>

        {/* Solutions List */}
        {brand.popularSolutions && brand.popularSolutions.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <span className="text-xs font-mono uppercase tracking-wider text-slate-500 font-semibold">
              Authorized Lineup:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {brand.popularSolutions.map((solution) => (
                <span
                  key={solution}
                  className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 text-slate-700"
                >
                  {solution}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons: Min 44px hit bounds, accessible labels */}
      <div className="pt-5 mt-5 border-t border-slate-100 flex items-center gap-2">
        <Link
          href={browsePath}
          className="flex-1 text-center py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-800 transition-colors cursor-pointer min-h-[44px] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
        >
          Browse Products
        </Link>
        <button
          type="button"
          onClick={onOpenQuote}
          className="py-2.5 px-3.5 rounded-xl bg-green-100 hover:bg-green-200 text-green-700 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
          title={`Request Enterprise Quote for ${brand.name}`}
          aria-label={`Request Enterprise Quote for ${brand.name}`}
        >
          <FileText size={15} aria-hidden="true" />
          <span>Quote</span>
        </button>
      </div>
    </div>
  );
}
