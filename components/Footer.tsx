import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ShieldCheck } from "lucide-react";

const Footer = () => {
  const linkSections = [
    {
      title: "DIVISIONS",
      links: [
        { text: "All Products", path: "/shop", icon: null },
        { text: "Software Licenses", path: "/software", icon: null },
        { text: "Fleet Hardware", path: "/hardware", icon: null },
        { text: "OEM Partners", path: "/partners", icon: null },
      ],
    },
    {
      title: "COMPANY",
      links: [
        { text: "Home", path: "/", icon: null },
        { text: "About Global-Tech", path: "/about", icon: null },
        { text: "Request a Quote", path: "/rfq", icon: null },
        { text: "Contact Us", path: "/contact", icon: null },
        { text: "My Orders", path: "/orders", icon: null },
      ],
    },
    {
      title: "LEGAL & TRUST",
      links: [
        { text: "Privacy Policy", path: "/privacy", icon: null },
        { text: "Terms of Sale", path: "/terms", icon: null },
        {
          text: "License & Refund Policy",
          path: "/refund-policy",
          icon: null,
        },
        { text: "GST & Compliance", path: "/compliance", icon: null },
      ],
    },
    {
      title: "CONTACT",
      links: [
        { text: "+91 80 4123 8900", path: "tel:+918041238900", icon: Phone },
        {
          text: "sales@global-tech.in",
          path: "mailto:sales@global-tech.in",
          icon: Mail,
        },
        { text: "Bengaluru, Karnataka, India", path: "/about", icon: MapPin },
      ],
    },
  ];

  return (
    <footer className="bg-slate-50 border-t border-slate-200 mt-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-12 border-b border-slate-200 text-slate-600">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt="Global-Tech"
                width={150}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm mt-5 text-sm leading-relaxed text-slate-600">
              Global-Tech is your direct B2B procurement partner for official
              enterprise software licenses and fleet-grade dashcam hardware —
              backed by 100% GST-compliant invoicing across India.
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700">
              <ShieldCheck
                size={14}
                className="text-green-600 shrink-0"
                aria-hidden="true"
              />
              <span>Authorized Reseller &middot; GSTIN Tax Invoicing</span>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8 text-sm">
            {linkSections.map((section) => (
              <div key={section.title}>
                <h3 className="text-xs font-semibold tracking-wider text-slate-900 mb-4">
                  {section.title}
                </h3>
                <ul className="space-y-2.5">
                  {section.links.map((link) => {
                    const Icon = link.icon;
                    return (
                      <li key={link.text} className="flex items-center gap-2">
                        {Icon && (
                          <Icon
                            size={14}
                            className="text-slate-400 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <Link
                          href={link.path}
                          className="text-slate-600 hover:text-slate-900 hover:underline transition-colors"
                        >
                          {link.text}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>
            Copyright {new Date().getFullYear()} &copy; Global-Tech Systems Pvt.
            Ltd. All Rights Reserved.
          </p>
          <p>Serving Indian enterprises &amp; developers since 1994.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
