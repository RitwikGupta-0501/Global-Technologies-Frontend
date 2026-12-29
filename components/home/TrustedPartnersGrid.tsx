"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { featuredOems } from "@/lib/trust-data";

const subscribeReducedMotion = (callback: () => void) => {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
};

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const getReducedMotionServerSnapshot = () => false;

const SHOWCASE_OEM_IDS = [
  "techsmith",
  "jetbrains",
  "docker",
  "intel",
  "teamviewer",
  "anydesk",
  "nordlayer",
  "smartbear",
  "parallels",
];

const TrustedPartnersGrid = () => {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  const visibleOems = SHOWCASE_OEM_IDS.map((id) =>
    featuredOems.find((oem) => oem.id === id)
  ).filter((oem): oem is (typeof featuredOems)[number] => Boolean(oem));
  const isRevealed = inView || reducedMotion;

  useEffect(() => {
    const node = gridRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setInView(entry.isIntersecting);
        });
      },
      { threshold: 0.35, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="oem-partners-heading"
      className="px-6 py-16 md:py-20 lg:py-24 max-w-5xl mx-auto"
    >
      <div className="flex flex-col items-center text-center">
        <h2
          id="oem-partners-heading"
          className="mx-auto max-w-xl text-center text-lg sm:text-xl font-medium text-neutral-700"
        >
          Authorized Software &amp; Technology Partners.{" "}
          <span className="text-neutral-400">
            Serving the developer community since 1994 &middot; TechSmith
            Exclusive India Distributor.
          </span>
        </h2>

        <Link
          href="/partners"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-green-600 hover:text-green-700 mt-4 group transition-colors"
        >
          <span>View all 40+ OEMs</span>
          <ArrowRight
            size={15}
            className="group-hover:translate-x-0.5 transition-transform"
            aria-hidden="true"
          />
        </Link>
      </div>

      <div
        ref={gridRef}
        className="mx-auto mt-10 grid max-w-3xl grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-8 sm:gap-y-10 items-center justify-items-center"
      >
        {visibleOems.map((oem, idx) => (
          <div
            key={oem.id}
            style={{
              transitionDelay:
                isRevealed && !reducedMotion ? `${idx * 100}ms` : "0ms",
              transitionDuration: isRevealed ? "320ms" : "0ms",
              opacity: isRevealed ? 1 : 0,
              filter: isRevealed ? "blur(0px)" : "blur(10px)",
              transform: isRevealed ? "translateY(0px)" : "translateY(-10px)",
            }}
            className="w-full flex items-center justify-center transition-[opacity,filter,transform] ease-out will-change-[opacity,filter,transform] motion-reduce:transition-none"
          >
            <Link
              href={`/partners?oem=${encodeURIComponent(oem.name)}#oem-directory`}
              title={oem.subtitle ? `${oem.name} — ${oem.subtitle}` : oem.name}
              className="flex items-center justify-center p-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
            >
              <Image
                src={oem.logoPath}
                alt={oem.name}
                width={152}
                height={48}
                unoptimized
                className="h-8 sm:h-9 w-auto max-w-[152px] object-contain grayscale contrast-125 opacity-80 hover:grayscale-0 hover:contrast-100 hover:opacity-100 transition-[filter,opacity] duration-200"
              />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TrustedPartnersGrid;
