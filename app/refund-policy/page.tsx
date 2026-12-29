import type { Metadata } from "next";
import LegalPageLayout, { LegalSection } from "~/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "License & Refund Policy | Global-Tech",
  description:
    "Cancellation, return, warranty, and refund policy for digital software license keys and imported fleet dashcams.",
};

const sections: LegalSection[] = [
  {
    id: "software-licenses",
    title: "Digital Software Licenses",
    paragraphs: [
      "Because commercial software activation keys, serial numbers, and vendor entitlements are issued electronically and cannot be reclaimed once distributed, digital software orders are non-refundable once the key has been provisioned or revealed.",
    ],
    bullets: [
      "Cancellations are accepted only before key provisioning or OEM entitlement registration has been initiated.",
      "If you receive a verified defective, duplicate, or invalid license key, Global-Tech will coordinate a replacement or refund with the authorized publisher.",
    ],
  },
  {
    id: "hardware-returns",
    title: "Hardware (Fleet Dashcams)",
    paragraphs: [
      "Physical hardware purchases are eligible for replacement or return under the following conditions:",
    ],
    bullets: [
      "Dead on arrival (DOA), manufacturing defect, or transit damage reported promptly upon delivery with unboxing photo/video evidence.",
      "Items must be returned in original manufacturer packaging with all accessories, mounts, cables, and serial labels intact.",
      "Subsequent functional failures within the coverage period are handled under the applicable OEM warranty process.",
    ],
  },
  {
    id: "refund-timeline",
    title: "Refund Processing & Timeline",
    paragraphs: [
      "Approved refunds are credited strictly to the original payment method used at checkout via Razorpay (or via bank transfer for NEFT/RTGS purchase orders).",
      "Once initiated, refunds typically reflect within 5–7 business days depending on your bank or card issuer.",
    ],
  },
  {
    id: "raising-claim",
    title: "How to Request a Cancellation or Claim",
    paragraphs: [
      "To initiate a cancellation, key verification, or hardware return claim, email sales@global-tech.in or call +91 80 4123 8900 with your Order ID, registered email, and a brief description (plus supporting photos/videos for hardware issues).",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <LegalPageLayout
      activePath="/refund-policy"
      title="License & Refund Policy"
      summary="Clear rules differentiating non-refundable digital activation keys from returnable and warranty-covered fleet dashcam hardware."
      lastUpdated="December 2026"
      sections={sections}
    />
  );
}
