import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, FileCheck2, ShieldCheck, Truck } from "lucide-react";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import RfqForm from "~/components/RfqForm";
import { ProductSchema } from "@/api/models/ProductSchema";

export const metadata: Metadata = {
  title: "Request a Volume Quote (RFQ) | Global-Tech",
  description:
    "Request custom B2B volume pricing for commercial software licenses and fleet-grade dashcams with 100% GST-compliant invoicing.",
};

async function getProducts(): Promise<ProductSchema[]> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000"}/api/products/`,
      { next: { revalidate: 300 } }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : data.items || data.results || [];
  } catch {
    return [];
  }
}

const STEPS = [
  {
    num: "01",
    title: "Share your requirement",
    desc: "Choose seats, models, or paste your bill of materials.",
  },
  {
    num: "02",
    title: "Receive a GST quote",
    desc: "Formal INR quotation with HSN/SAC breakdown.",
  },
  {
    num: "03",
    title: "PO or instant dispatch",
    desc: "Digital key delivery or insured hardware shipping.",
  },
];

export default async function RfqPage() {
  const products = await getProducts();

  return (
    <>
      <Navbar />
      <main id="store" className="bg-white">
        {/* Balanced header band */}
        <header className="border-b border-slate-100 bg-slate-50/70">
          <div className="max-w-6xl mx-auto px-6 py-12 sm:py-14">
            <div className="max-w-2xl">
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
                Request a Custom Quote
              </h1>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                Ordering 10+ software seats, multi-year renewals, or outfitting
                a commercial fleet? Share your requirements for authorized
                volume pricing and GST-compliant invoicing.
              </p>
            </div>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-6 py-12 sm:py-14 space-y-10">
          {/* Compact 3-step strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {STEPS.map((step) => (
              <div
                key={step.num}
                className="flex items-start gap-3.5 rounded-2xl border border-slate-200 bg-slate-50/50 p-5"
              >
                <span className="shrink-0 h-8 w-8 rounded-lg bg-slate-900 text-white text-xs font-semibold flex items-center justify-center">
                  {step.num}
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    {step.title}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5 leading-snug">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Form + restrained accent sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <RfqForm products={products} />
            </div>

            <aside className="lg:col-span-4 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 space-y-5">
                <h2 className="text-sm font-semibold text-slate-900">
                  What&apos;s included
                </h2>

                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 shrink-0 rounded-lg border border-emerald-200/70 bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <ShieldCheck size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      Authorized OEM pricing
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      Direct commercial seats and renewals from 40+ publishers.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 shrink-0 rounded-lg border border-amber-200/70 bg-amber-50 text-amber-700 flex items-center justify-center">
                    <FileCheck2 size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      GSTIN &amp; PO ready
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      Full HSN/SAC breakdown for corporate input tax credit.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="h-9 w-9 shrink-0 rounded-lg border border-blue-200/70 bg-blue-50 text-blue-700 flex items-center justify-center">
                    <Truck size={16} aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">
                      Pan-India dispatch
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      Insured courier delivery for imported fleet dashcams.
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col gap-2 text-xs">
                  <Link
                    href="/compliance"
                    className="group inline-flex items-center gap-1 font-medium text-slate-700 hover:text-slate-900"
                  >
                    <span>View GST &amp; compliance details</span>
                    <ArrowRight
                      size={13}
                      className="group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </Link>
                  <Link
                    href="/contact"
                    className="group inline-flex items-center gap-1 font-medium text-slate-700 hover:text-slate-900"
                  >
                    <span>Talk to our procurement team</span>
                    <ArrowRight
                      size={13}
                      className="group-hover:translate-x-0.5 transition-transform"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
