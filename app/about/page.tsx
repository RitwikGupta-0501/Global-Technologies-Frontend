import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import { ShieldCheck, Terminal, Video, Receipt, Building2 } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main id="store" className="w-full py-14 sm:py-20 bg-white min-h-[70vh]">
        <div className="max-w-5xl mx-auto px-6 space-y-12">
          {/* Header */}
          <div className="text-center space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-green-700 bg-green-100 px-3.5 py-1.5 rounded-full">
              <ShieldCheck size={15} />
              Authorized Direct Distributor
            </span>
            <h1 className="text-3xl sm:text-5xl font-semibold text-slate-800 tracking-tight">
              About Global-Tech
            </h1>
            <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed">
              India&apos;s trusted destination for genuine commercial IT software,
              fleet-grade dashcams, and corporate hardware procurement with
              mandatory GST ITC compliant invoicing.
            </p>
          </div>

          {/* Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-green-100 text-green-700 flex items-center justify-center">
                <Terminal size={20} />
              </div>
              <h3 className="font-semibold text-base text-slate-800">
                Genuine Software
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Direct-from-publisher licensing for Microsoft, enterprise
                security suites, server software, and cloud productivity tools.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
                <Video size={20} />
              </div>
              <h3 className="font-semibold text-base text-slate-800">
                Fleet-Grade Hardware
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dual-channel 4K dashcams, commercial telematics, and heavy-duty
                surveillance solutions tested for Indian operating conditions.
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <Receipt size={20} />
              </div>
              <h3 className="font-semibold text-base text-slate-800">
                100% Verified GST
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every order comes with official B2B tax invoices enabling 18%
                Input Tax Credit (ITC) claim for registered businesses.
              </p>
            </div>
          </div>

          {/* Corporate Hub Info */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-semibold text-slate-800 flex items-center gap-2">
              <Building2 size={20} className="text-green-600" />
              Corporate Technology Hub
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-slate-600">
              <div>
                <p className="font-semibold text-slate-800 mb-1">Headquarters</p>
                <p>
                  Tower B, Prestige Tech Park, Marathahalli-Sarjapur Ring Rd,
                  Kadubeesanahalli, Bengaluru, Karnataka 560103
                </p>
              </div>
              <div>
                <p className="font-semibold text-slate-800 mb-1">
                  Corporate Procurement Desk
                </p>
                <p>Email: b2b@globaltech.in</p>
                <p>Phone: +91 (080) 4129-8800</p>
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
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
