import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import ContactForm from "~/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | Global-Tech",
  description:
    "Reach Global-Tech Systems Pvt. Ltd. in Bengaluru for software licensing, fleet dashcam orders, GST invoicing, and enterprise procurement support.",
};

const CHANNELS = [
  {
    title: "Email Sales",
    value: "sales@global-tech.in",
    meta: "B2B Support",
    href: "mailto:sales@global-tech.in",
    iconStyle: "bg-emerald-50 text-emerald-700 border-emerald-200/70",
    hoverBorder: "hover:border-emerald-200",
    Icon: Mail,
  },
  {
    title: "Call Us",
    value: "+91 80 4123 8900",
    meta: "Mon–Sat · IST",
    href: "tel:+918041238900",
    iconStyle: "bg-amber-50 text-amber-700 border-amber-200/70",
    hoverBorder: "hover:border-amber-200",
    Icon: Phone,
  },
  {
    title: "Bengaluru Office",
    value: "Karnataka, India",
    meta: "Since 1994",
    href: "/about",
    iconStyle: "bg-blue-50 text-blue-700 border-blue-200/70",
    hoverBorder: "hover:border-blue-200",
    Icon: MapPin,
  },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="store" className="bg-white">
        <header className="border-b border-slate-100 bg-slate-50/70">
          <div className="max-w-6xl mx-auto px-6 py-12 sm:py-14">
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-slate-900">
              Contact Us
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Speak with our Bengaluru team about software license keys, fleet
              dashcam deployments, GST invoices, or existing order support.
            </p>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-6 py-12 sm:py-14 space-y-10">
          {/* Clean 3-column channel row with subtle accents matching OurSpec */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CHANNELS.map((item) => {
              const Icon = item.Icon;
              const isExternal =
                item.href.startsWith("mailto:") ||
                item.href.startsWith("tel:");
              const inner = (
                <>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`h-10 w-10 rounded-lg border flex items-center justify-center ${item.iconStyle}`}
                    >
                      <Icon size={18} aria-hidden="true" />
                    </div>
                    <span className="text-[11px] font-medium text-slate-500 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5">
                      {item.meta}
                    </span>
                  </div>
                  <div className="mt-5">
                    <h2 className="text-base font-semibold text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-slate-600 group-hover:text-slate-900 transition-colors">
                      <span>{item.value}</span>
                      <ArrowRight
                        size={14}
                        className="group-hover:translate-x-0.5 transition-transform"
                        aria-hidden="true"
                      />
                    </p>
                  </div>
                </>
              );

              return isExternal ? (
                <a
                  key={item.title}
                  href={item.href}
                  className={`group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 ${item.hoverBorder} transition-colors`}
                >
                  {inner}
                </a>
              ) : (
                <Link
                  key={item.title}
                  href={item.href}
                  className={`group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 ${item.hoverBorder} transition-colors`}
                >
                  {inner}
                </Link>
              );
            })}
          </div>

          {/* Form + restrained sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <ContactForm />
            </div>

            <aside className="lg:col-span-4 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-green-400">
                  Volume Orders
                </p>
                <h3 className="mt-2 text-lg font-semibold">
                  Buying 10+ seats or units?
                </h3>
                <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                  Use our dedicated RFQ form for formal GST-compliant quotes.
                </p>
                <Link
                  href="/rfq"
                  className="group mt-5 inline-flex items-center gap-2 h-10 px-4 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 hover:scale-103 active:scale-95 transition"
                >
                  <span>Open RFQ Form</span>
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 space-y-3 text-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Helpful Links
                </p>
                <div className="flex flex-col gap-2">
                  <Link
                    href="/compliance"
                    className="text-slate-700 hover:text-slate-900 hover:underline"
                  >
                    GST &amp; Authorized Reseller Compliance
                  </Link>
                  <Link
                    href="/refund-policy"
                    className="text-slate-700 hover:text-slate-900 hover:underline"
                  >
                    License &amp; Refund Policy
                  </Link>
                  <Link
                    href="/orders"
                    className="text-slate-700 hover:text-slate-900 hover:underline"
                  >
                    Track an Existing Order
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
