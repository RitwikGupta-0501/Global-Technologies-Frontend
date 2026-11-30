import React from "react";
import { ArrowRight, Briefcase, Code2, Compass, ShieldCheck } from "lucide-react";

const CATEGORIES = [
  {
    id: "dev-tools",
    title: "Developer Tools",
    Icon: Code2,
    desc: "IDEs, DevOps utilities, and coding environments for software engineering teams.",
    colorClass: "bg-green-50/70 border-green-200 hover:border-green-300",
    iconColorClass: "bg-green-100 text-green-700 group-hover:bg-green-600 group-hover:text-white",
    link: "#all-software",
  },
  {
    id: "cloud-security",
    title: "Cloud Security",
    Icon: ShieldCheck,
    desc: "Endpoint protection, firewalls, and enterprise cybersecurity suites.",
    colorClass: "bg-orange-50/70 border-orange-200 hover:border-orange-300",
    iconColorClass: "bg-orange-100 text-orange-700 group-hover:bg-orange-600 group-hover:text-white",
    link: "#all-software",
  },
  {
    id: "office",
    title: "Office & Productivity",
    Icon: Briefcase,
    desc: "Collaborative tools, document editing, and business management software.",
    colorClass: "bg-indigo-50/70 border-indigo-200 hover:border-indigo-300",
    iconColorClass: "bg-indigo-100 text-indigo-700 group-hover:bg-indigo-600 group-hover:text-white",
    link: "#all-software",
  },
  {
    id: "design-cad",
    title: "Design & CAD",
    Icon: Compass,
    desc: "3D modeling, vector graphics, and digital art licenses.",
    colorClass: "bg-slate-50 border-slate-200 hover:border-slate-300",
    iconColorClass: "bg-slate-200 text-slate-700 group-hover:bg-slate-800 group-hover:text-white",
    link: "#all-software",
  },
];

export default function SoftwareCategoryTiles() {
  return (
    <section className="w-full">
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 tracking-tight">
          Browse by Category
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Explore software tailored to your professional workflow.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CATEGORIES.map((cat) => {
          const Icon = cat.Icon;
          return (
            <a
              key={cat.id}
              href={cat.link}
              aria-label={`Browse ${cat.title} category`}
              className={`group flex items-start p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all duration-300 ${cat.colorClass}`}
            >
              <div
                className={`w-14 h-14 rounded-xl flex items-center justify-center mr-5 shrink-0 transition-colors duration-300 ${cat.iconColorClass}`}
                aria-hidden="true"
              >
                <Icon size={26} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-slate-800 mb-1">
                    {cat.title}
                  </h3>
                  <ArrowRight
                    size={18}
                    className="text-slate-400 group-hover:text-slate-800 transition-all group-hover:translate-x-1 duration-300"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed mt-1">
                  {cat.desc}
                </p>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
