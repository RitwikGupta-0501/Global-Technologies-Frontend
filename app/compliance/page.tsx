import type { Metadata } from "next";
import LegalPageLayout, { LegalSection } from "~/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "GST & Authorized Reseller Compliance | Global-Tech",
  description:
    "GST-compliant B2B invoicing, HSN/SAC tax breakdowns, input tax credit readiness, and authorized OEM software sourcing at Global-Tech.",
};

const sections: LegalSection[] = [
  {
    id: "gst-invoicing",
    title: "100% GST-Compliant B2B Invoicing",
    paragraphs: [
      "Every commercial transaction through Global-Tech Systems Pvt. Ltd. is billed with a valid Indian GST tax invoice designed for clean corporate accounting and Input Tax Credit (ITC) claims.",
    ],
    bullets: [
      "Seller and buyer GSTIN clearly displayed on every B2B invoice.",
      "Accurate HSN codes for hardware products and SAC codes for software licensing.",
      "Itemized CGST/SGST (intra-state) or IGST (inter-state) tax breakdowns.",
      "Printable invoice access directly from your authenticated order history.",
    ],
  },
  {
    id: "authorized-sourcing",
    title: "Authorized OEM Software Sourcing",
    paragraphs: [
      "Global-Tech supplies only genuine, audit-safe commercial licenses sourced directly through official publisher and authorized distribution channels — never grey-market or volume-abused keys.",
      "Serving the Indian software development and enterprise community since 1994, Global-Tech operates as the Exclusive India Distributor for TechSmith and an authorized reseller across 40+ global OEMs including JetBrains, Docker, Intel, TeamViewer, AnyDesk, NordLayer, SmartBear, and Parallels.",
    ],
  },
  {
    id: "hardware-import",
    title: "Imported Hardware Compliance",
    paragraphs: [
      "Fleet dashcams supplied under our hardware division are sourced through authorized import channels with proper commercial documentation and warranty support across India.",
    ],
  },
  {
    id: "vendor-onboarding",
    title: "Enterprise Vendor Onboarding",
    paragraphs: [
      "For corporate procurement teams, defence establishments, and educational institutions requiring vendor registration packets (GST certificate, PAN, authorized reseller letters, or formal quotation formats), please contact sales@global-tech.in.",
    ],
  },
];

export default function CompliancePage() {
  return (
    <LegalPageLayout
      activePath="/compliance"
      title="GST & Authorized Reseller Compliance"
      summary="How Global-Tech ensures audit-safe software licensing, legitimate hardware imports, and seamless Indian GST Input Tax Credit."
      lastUpdated="December 2026"
      sections={sections}
    />
  );
}
