"use client";

import React from "react";
import { featuredClients } from "@/lib/trust-data";
import LogoCarousel from "./LogoCarousel";

const TrustedClientsMarquee = () => {
  return (
    <section
      aria-labelledby="trusted-clients-heading"
      className="my-20 w-full"
    >
      <div className="flex flex-col items-center text-center mb-8 px-6 max-w-6xl mx-auto">
        <h2
          id="trusted-clients-heading"
          className="text-2xl font-semibold text-slate-800"
        >
          Trusted by Leading Enterprises, Defence &amp; Institutions
        </h2>
      </div>

      <LogoCarousel
        items={featuredClients}
        ariaLabel="Trusted enterprise, defence, and institutional clients"
      />
    </section>
  );
};

export default TrustedClientsMarquee;
