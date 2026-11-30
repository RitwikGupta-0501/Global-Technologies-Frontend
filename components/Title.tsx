"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import React from "react";

interface TitleProps {
  title: string;
  description: string;
  visibleButton?: boolean;
  href?: string;
}

const Title = ({
  title,
  description,
  visibleButton = true,
  href = "/shop",
}: TitleProps) => {
  return (
    <div className="flex flex-col items-center">
      <h2 className="text-2xl font-semibold text-slate-800">{title}</h2>
      {visibleButton && href ? (
        <Link
          href={href}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 text-sm text-slate-600 mt-2 group"
        >
          <p className="max-w-lg text-center">{description}</p>
          <span className="text-green-600 flex items-center gap-1 font-medium group-hover:translate-x-0.5 transition-transform">
            View more <ArrowRight size={14} />
          </span>
        </Link>
      ) : (
        <p className="max-w-lg text-center text-sm text-slate-600 mt-2">
          {description}
        </p>
      )}
    </div>
  );
};

export default Title;
