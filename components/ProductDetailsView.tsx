"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  StarIcon,
  EarthIcon,
  CreditCardIcon,
  ShieldCheckIcon,
  Check,
  FileText,
} from "lucide-react";
import { toast } from "sonner";
import { ProductSchema } from "@/api/models/ProductSchema";
import { getImageUrl } from "@/lib/utils";
import { useCart } from "~/context/CartContext";
import { useRequestQuote } from "~/context/RequestQuoteContext";
import { useFeatureGates } from "~/context/FeatureGateContext";

interface ProductDetailsViewProps {
  product: ProductSchema;
}

export default function ProductDetailsView({
  product,
}: ProductDetailsViewProps) {
  const router = useRouter();
  const { cart, addToCart, updateQty, formatPrice } = useCart();
  const { openQuoteModal } = useRequestQuote();
  const { isEnabled } = useFeatureGates();

  const images =
    product.images && product.images.length > 0 ? product.images : [""];
  const [mainImage, setMainImage] = useState(images[0]);
  const [selectedTab, setSelectedTab] = useState<
    "Description" | "Features" | "Specs" | "Reviews"
  >("Description");

  const cartItem = cart.find((item) => item.id === product.id);
  const isQuote = product.price_type === "quote";
  const hasReviews = Number(product.reviews || 0) > 0;
  const averageRating = Math.round(Number(product.rating || 0));

  const reviewsEnabled = isEnabled("product_reviews");
  const tabs: Array<"Description" | "Features" | "Specs" | "Reviews"> =
    reviewsEnabled
      ? ["Description", "Features", "Specs", "Reviews"]
      : ["Description", "Features", "Specs"];

  const handleAddToCart = () => {
    addToCart(product, 1);
    toast.success(`${product.name} added to cart`);
  };

  return (
    <div className="mx-6">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="text-gray-600 text-sm mt-8 mb-5 flex items-center gap-1.5">
          <Link href="/" className="hover:text-slate-900">
            Home
          </Link>
          <span>/</span>
          <Link
            href={
              product.category?.toLowerCase() === "software"
                ? "/software"
                : product.category?.toLowerCase() === "hardware"
                  ? "/hardware"
                  : "/shop"
            }
            className="hover:text-slate-900 capitalize"
          >
            {product.category || "Products"}
          </Link>
          <span>/</span>
          <span className="text-slate-800 font-medium truncate">
            {product.name}
          </span>
        </div>

        {/* Product Details */}
        <div className="flex max-lg:flex-col gap-12">
          {/* Gallery */}
          <div className="flex max-sm:flex-col-reverse gap-3">
            {images.length > 1 && (
              <div className="flex sm:flex-col gap-3">
                {images.map((image, index) => {
                  const thumbUrl = getImageUrl(image);
                  return (
                    <button
                      type="button"
                      key={index}
                      onClick={() => setMainImage(image)}
                      className={`bg-slate-100 flex items-center justify-center size-24 rounded-lg group cursor-pointer border transition ${
                        mainImage === image
                          ? "border-slate-800"
                          : "border-transparent"
                      }`}
                    >
                      <Image
                        src={thumbUrl}
                        className="max-h-16 w-auto object-contain group-hover:scale-105 transition"
                        alt={`${product.name} thumbnail ${index + 1}`}
                        width={64}
                        height={64}
                        unoptimized={thumbUrl.startsWith("http")}
                      />
                    </button>
                  );
                })}
              </div>
            )}
            <div className="flex justify-center items-center h-96 sm:size-113 bg-slate-100 rounded-lg p-6">
              <Image
                src={getImageUrl(mainImage)}
                alt={product.name}
                width={360}
                height={360}
                className="max-h-80 w-auto object-contain"
                unoptimized={getImageUrl(mainImage).startsWith("http")}
                priority
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-medium uppercase tracking-wider px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">
                {product.category}
              </span>
              {product.type && (
                <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-green-50 text-green-700">
                  {product.type}
                </span>
              )}
            </div>

            <h1 className="text-3xl font-semibold text-slate-800">
              {product.name}
            </h1>

            {hasReviews && (
              <div className="flex items-center mt-2">
                {Array(5)
                  .fill("")
                  .map((_, index) => (
                    <StarIcon
                      key={index}
                      size={14}
                      className="text-transparent mt-0.5"
                      fill={averageRating >= index + 1 ? "#00C950" : "#D1D5DB"}
                    />
                  ))}
                <p className="text-sm ml-3 text-slate-500">
                  {product.reviews} Reviews
                </p>
              </div>
            )}

            <div className="flex items-baseline my-6 gap-3 text-2xl font-semibold text-slate-800">
              {isQuote ? (
                <span className="text-indigo-600">Custom Volume Pricing</span>
              ) : (
                <>
                  <p>{formatPrice(product.price)}</p>
                  <span className="text-xs font-normal text-slate-500">
                    + GST as applicable
                  </span>
                </>
              )}
            </div>

            <p className="text-sm text-slate-600 max-w-xl leading-relaxed">
              {product.description}
            </p>

            {/* Dual-Speed Procurement Actions */}
            <div className="flex flex-wrap items-end gap-5 mt-10">
              {isQuote ? (
                <button
                  type="button"
                  onClick={() => openQuoteModal(product)}
                  className="bg-slate-800 text-white px-10 py-3.5 text-sm font-medium rounded hover:bg-slate-900 active:scale-95 transition flex items-center gap-2"
                >
                  <FileText size={16} />
                  Request Custom Quote
                </button>
              ) : (
                <>
                  {cartItem && (
                    <div className="flex flex-col gap-2">
                      <p className="text-sm text-slate-700 font-semibold">
                        Quantity
                      </p>
                      <div className="inline-flex items-center gap-3 px-3 py-1.5 rounded border border-slate-200 text-slate-700">
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, -1)}
                          className="p-1 select-none hover:text-slate-900"
                          aria-label="Decrease quantity"
                        >
                          -
                        </button>
                        <p className="px-1 font-medium">{cartItem.qty}</p>
                        <button
                          type="button"
                          onClick={() => updateQty(product.id, 1)}
                          className="p-1 select-none hover:text-slate-900"
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      !cartItem ? handleAddToCart() : router.push("/cart")
                    }
                    className="bg-slate-800 text-white px-10 py-3.5 text-sm font-medium rounded hover:bg-slate-900 active:scale-95 transition"
                  >
                    {!cartItem ? "Add to Cart" : "View Cart"}
                  </button>
                </>
              )}
            </div>

            <hr className="border-gray-300 my-6" />

            <div className="flex flex-col gap-4 text-sm text-slate-500">
              <p className="flex items-center gap-3">
                <EarthIcon size={18} className="text-slate-400 shrink-0" />
                {product.category?.toLowerCase() === "software"
                  ? "Instant digital license key delivery"
                  : "Pan-India insured express hardware dispatch"}
              </p>
              <p className="flex items-center gap-3">
                <CreditCardIcon size={18} className="text-slate-400 shrink-0" />
                100% Secured Razorpay Checkout &amp; GST Tax Invoice
              </p>
              <p className="flex items-center gap-3">
                <ShieldCheckIcon size={18} className="text-slate-400 shrink-0" />
                Authorized Enterprise Distributor Warranty
              </p>
            </div>
          </div>
        </div>

        {/* Description / Features / Specs / Gated Reviews Tabs */}
        <div className="my-16 text-sm text-slate-600">
          <div className="flex border-b border-slate-200 mb-6 max-w-2xl">
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab}
                onClick={() => setSelectedTab(tab)}
                className={`px-4 py-2.5 font-medium transition ${
                  tab === selectedTab
                    ? "border-b-2 border-slate-800 text-slate-800 font-semibold"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {selectedTab === "Description" && (
            <p className="max-w-2xl leading-relaxed">{product.description}</p>
          )}

          {selectedTab === "Features" && (
            <ul className="max-w-2xl space-y-2.5">
              {product.features && product.features.length > 0 ? (
                product.features.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      className="text-green-600 mt-0.5 shrink-0"
                    />
                    <span>{feat}</span>
                  </li>
                ))
              ) : (
                <li className="text-slate-400">
                  No additional features listed.
                </li>
              )}
            </ul>
          )}

          {selectedTab === "Specs" && (
            <div className="max-w-2xl border border-slate-200 rounded-lg overflow-hidden">
              {product.specs && Object.keys(product.specs).length > 0 ? (
                <table className="w-full text-left text-sm">
                  <tbody>
                    {Object.entries(product.specs).map(([k, v]) => (
                      <tr
                        key={k}
                        className="border-b border-slate-100 last:border-none"
                      >
                        <th className="py-3 px-4 bg-slate-50 font-medium text-slate-700 w-1/3 capitalize">
                          {k.replace(/_/g, " ")}
                        </th>
                        <td className="py-3 px-4 text-slate-600">
                          {String(v)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="p-4 text-slate-400">
                  No technical specifications available.
                </p>
              )}
            </div>
          )}

          {selectedTab === "Reviews" && reviewsEnabled && (
            <div className="max-w-2xl py-4 text-slate-500">
              {hasReviews ? (
                <p>
                  Average rating: {Number(product.rating).toFixed(1)} / 5 (
                  {product.reviews} verified reviews).
                </p>
              ) : (
                <p>No customer reviews yet for this product.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
