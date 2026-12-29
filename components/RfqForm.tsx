"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Loader2, Mail } from "lucide-react";
import { toast } from "sonner";
import { DefaultService } from "@/api/services/DefaultService";
import { ProductSchema } from "@/api/models/ProductSchema";
import { useAuth } from "~/context/AuthContext";

interface RfqFormProps {
  products: ProductSchema[];
}

const QUANTITY_PRESETS = [10, 25, 50, 100, 250];

export default function RfqForm({ products }: RfqFormProps) {
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedLabel, setSubmittedLabel] = useState("");

  const [productId, setProductId] = useState<string>(
    products.length > 0 ? String(products[0].id) : "custom"
  );
  const [company, setCompany] = useState("");
  const [gstin, setGstin] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState(25);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  useEffect(() => {
    if (user?.email) {
      setEmail((prev) => prev || user.email || "");
    }
  }, [user]);

  const isCustomInquiry = productId === "custom" || products.length === 0;
  const selectedProduct = products.find((p) => String(p.id) === productId);

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `B2B Volume Quote Request${company.trim() ? ` — ${company.trim()}` : ""}`
    );
    const lines = [
      `Product: ${selectedProduct ? selectedProduct.name : "General / Multi-item quote"}`,
      `Quantity: ${quantity}`,
      company.trim() ? `Company: ${company.trim()}` : null,
      gstin.trim() ? `GSTIN: ${gstin.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      phone.trim() ? `Phone: ${phone.trim()}` : null,
      "",
      "Requirements:",
      message.trim(),
    ].filter((line): line is string => line !== null);

    return `mailto:sales@global-tech.in?subject=${subject}&body=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (message.trim().length < 20) {
      toast.error(
        "Please provide at least 20 characters describing your requirements."
      );
      return;
    }

    if (isCustomInquiry) {
      window.location.href = buildMailtoHref();
      setSubmittedLabel("your custom volume requirement");
      setSubmitted(true);
      toast.success("Opened email draft to sales@global-tech.in.");
      return;
    }

    setLoading(true);
    try {
      const enrichedMessage = [
        message.trim(),
        company.trim() ? `Company: ${company.trim()}` : null,
        gstin.trim() ? `GSTIN: ${gstin.trim()}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      await DefaultService.quotesApiCreateQuoteRequest({
        product_id: Number(productId),
        email: email.trim(),
        phone: phone.trim() || undefined,
        quantity: Number(quantity) || 1,
        message: enrichedMessage,
        website: website || undefined,
      });

      setSubmittedLabel(selectedProduct?.name || "your selected product");
      setSubmitted(true);
      toast.success("Quote request received!");
    } catch (error: unknown) {
      console.error(error);
      const apiErr = error as {
        body?: { detail?: Array<{ msg?: string }> | string; message?: string };
      };
      const detail = apiErr?.body?.detail;
      const errorMsg = Array.isArray(detail)
        ? detail
            .map((d) => d.msg || "")
            .filter(Boolean)
            .join(", ")
        : (typeof detail === "string" ? detail : apiErr?.body?.message) ||
          "Failed to submit request. Please try again or email sales@global-tech.in.";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-green-50/70 p-10 sm:p-14 text-center">
        <div className="mx-auto mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-green-600 text-white shadow-sm">
          <Check size={30} aria-hidden="true" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
          Quote request ready
        </h2>
        <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-md mx-auto leading-relaxed">
          We&apos;ve prepared your request for{" "}
          <strong className="text-slate-900">{submittedLabel}</strong> (
          <strong className="text-slate-900">{quantity}</strong> seats/units).
          Our procurement team will follow up with GST-compliant volume pricing.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage("");
            }}
            className="h-11 px-5 rounded-xl border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors"
          >
            Submit another request
          </button>
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 h-11 px-6 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 hover:scale-103 active:scale-95 transition"
          >
            <span>Browse Catalog</span>
            <ArrowRight
              size={15}
              className="group-hover:translate-x-0.5 transition-transform"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
    >
      {/* Honeypot */}
      <input
        type="text"
        name="website"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Build your quote request
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Pick a product or send a custom multi-item requirement.
        </p>
      </div>

      {/* Product select — hidden when no live catalog items are loaded */}
      {products.length > 0 && (
        <div className="space-y-2">
          <label
            htmlFor="rfq-product"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Product / Requirement
          </label>
          <select
            id="rfq-product"
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400 transition-colors"
          >
            {products.map((product) => (
              <option key={product.id} value={String(product.id)}>
                {product.name} ({product.category})
              </option>
            ))}
            <option value="custom">
              Multi-product / Custom requirement (email draft)
            </option>
          </select>
        </div>
      )}

      {/* Quantity presets + manual input */}
      <div className="space-y-2">
        <label
          htmlFor="rfq-quantity"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
        >
          Estimated Seats / Units
        </label>
        <div className="flex flex-wrap items-center gap-2">
          {QUANTITY_PRESETS.map((preset) => {
            const active = quantity === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => setQuantity(preset)}
                className={`h-10 px-4 rounded-xl text-sm font-medium border transition-all ${
                  active
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-white"
                }`}
              >
                {preset === 250 ? "250+" : preset}
              </button>
            );
          })}
          <input
            id="rfq-quantity"
            type="number"
            min={1}
            required
            value={quantity}
            onChange={(e) =>
              setQuantity(Math.max(1, Number(e.target.value) || 1))
            }
            aria-label="Custom quantity"
            className="w-24 h-10 px-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-slate-400 transition-colors"
          />
        </div>
      </div>

      {/* Contact fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="rfq-email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Work Email <span className="text-red-500">*</span>
          </label>
          <input
            id="rfq-email"
            type="email"
            required
            placeholder="procurement@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400 transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="rfq-phone"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Phone{" "}
            <span className="font-normal normal-case text-slate-400">
              (optional)
            </span>
          </label>
          <input
            id="rfq-phone"
            type="tel"
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400 transition-colors"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="rfq-company"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Company Name{" "}
            <span className="font-normal normal-case text-slate-400">
              (optional)
            </span>
          </label>
          <input
            id="rfq-company"
            type="text"
            placeholder="Acme Technologies Pvt. Ltd."
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400 transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="rfq-gstin"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            GSTIN{" "}
            <span className="font-normal normal-case text-slate-400">
              (optional)
            </span>
          </label>
          <input
            id="rfq-gstin"
            type="text"
            placeholder="29ABCDE1234F1Z5"
            value={gstin}
            onChange={(e) => setGstin(e.target.value.toUpperCase())}
            className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-sm font-mono text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400 transition-colors"
          />
        </div>
      </div>

      {/* Requirements */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label
            htmlFor="rfq-message"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Requirements <span className="text-red-500">*</span>
          </label>
          <span
            className={`text-[11px] font-medium ${
              message.trim().length >= 20 ? "text-green-600" : "text-slate-400"
            }`}
          >
            {message.trim().length}/20 min characters
          </span>
        </div>
        <textarea
          id="rfq-message"
          required
          minLength={20}
          rows={4}
          placeholder="Share renewal dates, preferred publishers/models, fleet locations, or PO/billing timelines..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400 transition-colors resize-y"
        />
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={loading}
          className="group inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-green-600 text-white text-sm font-medium hover:bg-green-700 hover:scale-103 active:scale-95 transition disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : isCustomInquiry ? (
            <>
              <Mail size={16} aria-hidden="true" />
              <span>Draft Email Quote Request</span>
            </>
          ) : (
            <>
              <span>Submit Quote Request</span>
              <ArrowRight
                size={16}
                className="group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </>
          )}
        </button>

        <p className="text-xs text-slate-500">
          {isCustomInquiry
            ? "Opens a pre-filled draft to sales@global-tech.in."
            : "Submitted directly to our procurement desk."}
        </p>
      </div>
    </form>
  );
}
