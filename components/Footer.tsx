import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";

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
        { text: "My Orders", path: "/orders", icon: null },
        { text: "Procurement Cart", path: "/cart", icon: null },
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
    <footer className="mx-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-10 border-b border-slate-500/30 text-slate-500">
          <div>
            <Link href="/" className="inline-block">
              <Image
                src="/logo.png"
                alt="Global-Tech"
                width={150}
                height={40}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="max-w-[410px] mt-6 text-sm leading-relaxed">
              Global-Tech is your direct B2B procurement partner for official
              enterprise software licenses and fleet-grade dashcam hardware —
              backed by 100% GST-compliant invoicing across India.
            </p>
          </div>
          <div className="flex flex-wrap justify-between w-full md:w-[48%] gap-5 text-sm">
            {linkSections.map((section, index) => (
              <div key={index}>
                <h3 className="font-medium text-slate-700 md:mb-5 mb-3">
                  {section.title}
                </h3>
                <ul className="space-y-2.5">
                  {section.links.map((link, i) => {
                    const Icon = link.icon;
                    return (
                      <li key={i} className="flex items-center gap-2">
                        {Icon && (
                          <Icon size={15} className="text-slate-400 shrink-0" />
                        )}
                        <Link
                          href={link.path}
                          className="hover:underline transition"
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
        <p className="py-4 text-sm text-slate-500">
          Copyright {new Date().getFullYear()} © Global-Tech Systems Pvt. Ltd.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
