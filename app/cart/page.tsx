"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShoppingBag, Trash2Icon } from "lucide-react";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import PageTitle from "~/components/PageTitle";
import OrderSummary from "~/components/OrderSummary";
import { useCart } from "~/context/CartContext";
import { getImageUrl } from "@/lib/utils";

export default function CartPage() {
  const { cart, updateQty, removeFromCart, formatPrice } = useCart();

  return (
    <>
      <Navbar />
      <main id="store" className="bg-white min-h-[75vh]">
        {cart.length > 0 ? (
          <div className="mx-6 py-6 text-slate-800">
            <div className="max-w-7xl mx-auto">
              <PageTitle
                heading="My Cart"
                text={`${cart.length} ${cart.length === 1 ? "item" : "items"} in your cart`}
                path="/shop"
                linkText="Add more"
              />

              <div className="flex items-start justify-between gap-8 max-lg:flex-col">
                <table className="w-full max-w-4xl text-slate-600 table-auto">
                  <thead>
                    <tr className="max-sm:text-sm border-b border-slate-200 text-slate-500">
                      <th className="text-left pb-3 font-medium">Product</th>
                      <th className="pb-3 font-medium">Quantity</th>
                      <th className="pb-3 font-medium">Total Price</th>
                      <th className="pb-3 font-medium">Remove</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item) => {
                      const imgUrl = getImageUrl(item.images?.[0]);
                      const unitPrice = Number(item.price || 0);
                      return (
                        <tr
                          key={item.id}
                          className="border-b border-slate-100 last:border-none"
                        >
                          <td className="flex items-center gap-3 my-4 pr-3">
                            <Link
                              href={`/product/${item.id}-${item.slug}`}
                              className="flex items-center justify-center bg-slate-100 size-18 rounded-md shrink-0 p-2"
                            >
                              <Image
                                src={imgUrl}
                                className="h-14 w-auto object-contain"
                                alt={item.name}
                                width={56}
                                height={56}
                                unoptimized={imgUrl.startsWith("http")}
                              />
                            </Link>
                            <div className="min-w-0">
                              <Link
                                href={`/product/${item.id}-${item.slug}`}
                                className="font-medium text-slate-800 max-sm:text-sm hover:underline block truncate"
                              >
                                {item.name}
                              </Link>
                              <p className="text-xs text-slate-500 capitalize">
                                {item.category}
                              </p>
                              <p className="text-sm font-medium text-slate-700 mt-0.5">
                                {formatPrice(item.price)}
                              </p>
                            </div>
                          </td>
                          <td className="text-center">
                            <div className="inline-flex items-center gap-1 sm:gap-3 px-2.5 py-1 rounded border border-slate-200 max-sm:text-sm text-slate-600">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, -1)}
                                className="p-1 select-none hover:text-slate-900"
                                aria-label="Decrease quantity"
                              >
                                -
                              </button>
                              <span className="p-1 font-medium">
                                {item.qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                className="p-1 select-none hover:text-slate-900"
                                aria-label="Increase quantity"
                              >
                                +
                              </button>
                            </div>
                          </td>
                          <td className="text-center font-medium text-slate-800">
                            {formatPrice(unitPrice * item.qty)}
                          </td>
                          <td className="text-center">
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="text-red-500 hover:bg-red-50 p-2.5 rounded-full active:scale-95 transition-all"
                            >
                              <Trash2Icon size={18} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                <OrderSummary />
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white min-h-[65vh] flex items-center justify-center px-6 py-16">
            <div className="text-center max-w-2xl mx-auto">
              <div
                className="animate-blur-reveal mx-auto mb-5 flex justify-center text-slate-500"
                style={{ animationDelay: "0ms" }}
              >
                <ShoppingBag size={44} strokeWidth={1.6} aria-hidden="true" />
              </div>

              <h1
                className="animate-blur-reveal text-4xl sm:text-5xl font-semibold tracking-tight leading-tight bg-gradient-to-b from-slate-900 via-slate-700 to-green-600 bg-clip-text text-transparent"
                style={{ animationDelay: "90ms" }}
              >
                Your cart is empty.
              </h1>

              <p
                className="animate-blur-reveal mt-3 text-sm sm:text-base text-slate-600 leading-relaxed"
                style={{ animationDelay: "160ms" }}
              >
                Add commercial software licenses or fleet dashcams to check out
                with instant GST-compliant invoicing.
              </p>

              <div
                className="animate-blur-reveal mt-7 flex flex-wrap items-center justify-center gap-3"
                style={{ animationDelay: "230ms" }}
              >
                <Link
                  href="/shop"
                  className="group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 hover:scale-103 active:scale-95 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                >
                  <span>Browse Products</span>
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/rfq"
                  className="inline-flex items-center justify-center h-12 px-6 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 text-sm font-medium hover:bg-white hover:border-slate-300 hover:scale-103 active:scale-95 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
