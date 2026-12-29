import type { Metadata } from "next";
import LegalPageLayout, { LegalSection } from "~/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms of Sale | Global-Tech",
  description:
    "Terms and conditions governing software license procurement, fleet dashcam orders, GST invoicing, and RFQ quotes at Global-Tech.",
};

const sections: LegalSection[] = [
  {
    id: "scope",
    title: "Scope & Acceptance",
    paragraphs: [
      "These Terms of Sale govern all purchases, license subscriptions, hardware orders, and quotation requests placed with Global-Tech Systems Pvt. Ltd. through this website or via direct purchase order.",
      "By placing an order, you confirm that you are authorized to bind yourself or your organization to these terms.",
    ],
  },
  {
    id: "pricing-quotes",
    title: "Orders, Pricing & Volume Quotes (RFQ)",
    paragraphs: [
      "Self-serve catalog prices are displayed in Indian Rupees (INR). Applicable GST is calculated and itemized on the final tax invoice.",
      "Custom volume quotations (RFQs) issued by our procurement team remain valid only for the period specified on the quotation document and are subject to OEM pricing updates or currency fluctuations thereafter.",
    ],
  },
  {
    id: "fulfillment",
    title: "Digital & Physical Fulfillment",
    paragraphs: [
      "Global-Tech operates two distinct fulfillment workflows:",
    ],
    bullets: [
      "Software licenses: Delivered digitally via your authenticated account portal and/or registered email address once payment is confirmed.",
      "Fleet dashcams & hardware: Dispatched across India via insured courier partners. Estimated delivery timelines are provided in good faith and may vary due to regional transit conditions.",
    ],
  },
  {
    id: "gst-invoicing",
    title: "Taxes & GSTIN Accuracy",
    paragraphs: [
      "Corporate buyers seeking Input Tax Credit (ITC) must enter a valid company name and GSTIN prior to completing checkout. Global-Tech is not responsible for delayed ITC claims resulting from inaccurate buyer tax details.",
      "Any invoice correction request must be submitted before monthly GST return filing cutoffs.",
    ],
  },
  {
    id: "license-terms",
    title: "Software Licensing & Authorized Use",
    paragraphs: [
      "All software products are genuine commercial entitlements sourced through authorized OEM channels. Your use of any software is governed by the respective publisher's End User License Agreement (EULA).",
      "Unauthorized redistribution, resale, or sharing of commercial activation keys is strictly prohibited.",
    ],
  },
  {
    id: "liability-jurisdiction",
    title: "Warranties, Liability & Governing Law",
    paragraphs: [
      "Physical hardware carries the applicable manufacturer/importer warranty terms. To the fullest extent permitted by law, Global-Tech's total liability for any order shall not exceed the amount paid for the specific product giving rise to the claim.",
      "These terms are governed by the laws of India, with exclusive jurisdiction in the courts of Bengaluru, Karnataka.",
    ],
  },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      activePath="/terms"
      title="Terms of Sale"
      summary="Commercial terms covering self-serve orders, custom RFQ volume quotes, digital license delivery, hardware dispatch, and GST billing."
      lastUpdated="December 2026"
      sections={sections}
    />
  );
}
