import type { Metadata } from "next";
import LegalPageLayout, { LegalSection } from "~/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy | Global-Tech",
  description:
    "How Global-Tech Systems Pvt. Ltd. collects, uses, and safeguards customer, GSTIN, and payment information.",
};

const sections: LegalSection[] = [
  {
    id: "information-collected",
    title: "Information We Collect",
    paragraphs: [
      "When you browse, register an account, request a volume quote, or place an order with Global-Tech Systems Pvt. Ltd., we collect only the information required to fulfill commercial software licensing and hardware orders.",
    ],
    bullets: [
      "Contact and account details: full name, work email address, phone number, and hashed authentication credentials.",
      "Business and tax information: company name, GSTIN, billing address, shipping address, and purchase order references.",
      "Transaction metadata: order IDs, SKU details, fulfillment status, and invoice records.",
    ],
  },
  {
    id: "payments",
    title: "Payments & Razorpay Processing",
    paragraphs: [
      "Online payments in INR are processed securely through Razorpay. Global-Tech does not store raw credit/debit card numbers, CVVs, UPI PINs, or net-banking credentials on our servers.",
      "Razorpay's handling of payment credentials is governed by their own privacy policy and PCI-DSS security standards.",
    ],
  },
  {
    id: "how-we-use-data",
    title: "How We Use Your Information",
    paragraphs: [
      "We use collected information strictly to operate the storefront, fulfill orders, and meet statutory compliance obligations in India:",
    ],
    bullets: [
      "Provisioning authorized software license keys, serial numbers, and vendor activation credentials.",
      "Generating 100% GST-compliant B2B tax invoices with your company GSTIN and applicable HSN/SAC codes.",
      "Arranging insured courier dispatch and shipment tracking for imported fleet dashcam hardware.",
      "Responding to custom volume quotation (RFQ) inquiries and renewal reminders.",
    ],
  },
  {
    id: "cookies-storage",
    title: "Cookies & Local Storage",
    paragraphs: [
      "We use essential cookies and browser storage strictly to maintain your authenticated session, preserve items in your procurement cart, and remember core storefront preferences.",
      "Disabling essential storage may prevent sign-in or cart checkout from functioning properly.",
    ],
  },
  {
    id: "data-sharing",
    title: "Information Sharing",
    paragraphs: [
      "We do not sell or rent customer data. We share information only with parties directly required to complete your order or satisfy legal obligations:",
    ],
    bullets: [
      "Authorized software publishers and OEM distributors (for license entitlement registration).",
      "Logistics and courier partners (for physical hardware delivery and tracking).",
      "Payment gateways (Razorpay) and tax/regulatory authorities where required under Indian law.",
    ],
  },
  {
    id: "retention-rights",
    title: "Data Retention & Your Rights",
    paragraphs: [
      "Account details are retained while your account remains active. Statutory tax invoices and transaction records are retained as mandated under Indian GST and accounting laws.",
      "You may request access to, correction of, or deletion of non-statutory personal data by writing to sales@global-tech.in from your registered email address.",
    ],
  },
  {
    id: "security-contact",
    title: "Security & Grievance Contact",
    paragraphs: [
      "We apply reasonable administrative and technical safeguards, including encrypted transport (HTTPS) and authenticated API access, to protect buyer information from unauthorized access.",
      "For privacy questions or grievance requests, contact Global-Tech Systems Pvt. Ltd., Bengaluru, Karnataka, India at sales@global-tech.in or +91 80 4123 8900.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      activePath="/privacy"
      title="Privacy Policy"
      summary="How Global-Tech Systems Pvt. Ltd. handles account details, corporate GSTIN records, software fulfillment data, and online payments."
      lastUpdated="December 2026"
      sections={sections}
    />
  );
}
