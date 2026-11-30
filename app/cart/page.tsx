"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Trash2Icon } from "lucide-react";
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
          <div className="min-h-[70vh] mx-6 flex flex-col items-center justify-center text-slate-400 gap-4">
            <h1 className="text-2xl sm:text-4xl font-semibold">
              Your cart is empty
            </h1>
            <Link
              href="/shop"
              className="px-6 py-2.5 bg-slate-800 text-white text-sm rounded-md hover:bg-slate-900 transition"
            >
              Browse Products
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
