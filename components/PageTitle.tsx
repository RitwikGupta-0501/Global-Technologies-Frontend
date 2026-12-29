"use client";

import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";

interface PageTitleProps {
  heading: string;
  text: string;
  path?: string;
  linkText?: string;
}

const PageTitle = ({
  heading,
  text,
  path = "/shop",
  linkText,
}: PageTitleProps) => {
  return (
    <div className="my-6">
      <h1 className="text-2xl font-semibold text-slate-800">{heading}</h1>
      <div className="flex items-center gap-3 mt-1">
        <p className="text-slate-600 text-sm">{text}</p>
        {linkText && (
          <Link
            href={path}
            className="flex items-center gap-1 text-green-600 text-sm font-medium hover:underline"
          >
            {linkText} <ArrowRightIcon size={14} />
          </Link>
        )}
      </div>
    </div>
  );
};

export default PageTitle;
