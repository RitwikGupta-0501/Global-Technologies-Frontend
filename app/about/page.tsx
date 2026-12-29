import Link from "next/link";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import {
  ArrowRight,
  Building2,
  Receipt,
  ShieldCheck,
  Terminal,
  Video,
} from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main id="store" className="w-full py-14 sm:py-20 bg-white min-h-[70vh]">
        <div className="max-w-5xl mx-auto px-6 space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-green-700 bg-green-100 px-3.5 py-1.5 rounded-full">
              <ShieldCheck size={15} aria-hidden="true" />
              Authorized Direct Distributor
            </span>
            <h1 className="text-3xl sm:text-5xl font-semibold text-slate-800 tracking-tight">
              About Global-Tech
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed">
              India&apos;s trusted destination for genuine commercial IT
              software, fleet-grade dashcams, and corporate hardware procurement
              with mandatory GST ITC compliant invoicing.
            </p>
          </div>

          {/* Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/software"
              className="group bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3 hover:border-green-300 transition-colors block"
            >
              <div className="w-10 h-10 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">
                <Terminal size={20} aria-hidden="true" />
              </div>
              <h2 className="font-semibold text-base text-slate-800 group-hover:text-green-700 transition-colors">
                Genuine Software
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Direct-from-publisher licensing for TechSmith, JetBrains,
                Docker, Intel, and 40+ global OEMs.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-green-700">
                Browse software
                <ArrowRight
                  size={13}
                  className="group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              href="/hardware"
              className="group bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3 hover:border-orange-300 transition-colors block"
            >
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
                <Video size={20} aria-hidden="true" />
              </div>
              <h2 className="font-semibold text-base text-slate-800 group-hover:text-orange-700 transition-colors">
                Fleet-Grade Hardware
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Imported dual-channel 4K dashcams and commercial fleet hardware
                built for Indian operating conditions.
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-orange-700">
                Browse hardware
                <ArrowRight
                  size={13}
                  className="group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </span>
            </Link>

            <Link
              href="/compliance"
              className="group bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3 hover:border-indigo-300 transition-colors block"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <Receipt size={20} aria-hidden="true" />
              </div>
              <h2 className="font-semibold text-base text-slate-800 group-hover:text-indigo-700 transition-colors">
                100% Verified GST
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every order comes with official B2B tax invoices with HSN/SAC
                breakdowns for corporate Input Tax Credit (ITC).
              </p>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-indigo-700">
                View compliance
                <ArrowRight
                  size={13}
                  className="group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>

          {/* Corporate Hub Info */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
              <Building2 size={20} className="text-green-600" aria-hidden="true" />
              Corporate Technology Hub
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-slate-600">
              <div>
                <p className="font-semibold text-slate-800 mb-1">Headquarters</p>
                <p>Bengaluru, Karnataka, India</p>
              </div>
              <div>
                <p className="font-semibold text-slate-800 mb-1">
                  Corporate Procurement Desk
                </p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:sales@global-tech.in"
                    className="text-slate-800 hover:underline"
                  >
                    sales@global-tech.in
                  </a>
                </p>
                <p>
                  Phone:{" "}
                  <a
                    href="tel:+918041238900"
                    className="text-slate-800 hover:underline"
                  >
                    +91 80 4123 8900
                  </a>
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-800 mb-1">
                  Fulfillment Network
                </p>
                <p>
                  Pan-India insured express logistics with real-time consignment
                  tracking and OEM warranty support.
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center gap-3">
              <Link
                href="/rfq"
                className="group inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 hover:scale-103 active:scale-95 transition"
              >
                <span>Request a Custom Quote</span>
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/partners"
                className="inline-flex items-center h-10 px-5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors"
              >
                View OEM Partners
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center h-10 px-5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
