"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import PageTitle from "~/components/PageTitle";
import RatingModal, { RatingModalTarget } from "~/components/RatingModal";
import { useAuth } from "~/context/AuthContext";
import { FeatureGate } from "~/context/FeatureGateContext";
import { DefaultService } from "@/api/services/DefaultService";
import type { OrderOutSchema } from "@/api/models/OrderOutSchema";
import {
  CheckCircle2,
  Clock,
  Truck,
  AlertCircle,
  ArrowRight,
  Receipt,
  DotIcon,
  RotateCcw,
  PackageOpen,
  Mail,
} from "lucide-react";

export default function OrdersPage() {
  const { user, isLoading: authLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<OrderOutSchema[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<string>("ALL");
  const [ratingModal, setRatingModal] = useState<RatingModalTarget | null>(
    null
  );

  const fetchOrders = useCallback(() => {
    setLoading(true);
    setError(null);
    DefaultService.orderApiGetMyOrders()
      .then((data) => {
        setOrders(data || []);
      })
      .catch((err) => {
        console.error("Failed to load orders:", err);
        setError("We couldn't load your orders right now. Please try again.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth?redirect=/orders");
      return;
    }

    if (!user) return;

    let cancelled = false;
    DefaultService.orderApiGetMyOrders()
      .then((data) => {
        if (!cancelled) {
          setOrders(data || []);
          setError(null);
        }
      })
      .catch((err) => {
        console.error("Failed to load orders:", err);
        if (!cancelled) {
          setError("We couldn't load your orders right now. Please try again.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [user, authLoading, router]);

  const filteredOrders = orders.filter((order) => {
    if (filter === "ALL") return true;
    return order.status.toUpperCase() === filter.toUpperCase();
  });

  const getStatusBadge = (status: string) => {
    switch (status.toUpperCase()) {
      case "PAID":
        return (
          <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-green-700 bg-green-100">
            <DotIcon size={14} className="scale-150" />
            Paid
          </span>
        );
      case "PENDING":
        return (
          <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-yellow-700 bg-yellow-100">
            <Clock size={12} />
            Pending
          </span>
        );
      case "SHIPPED":
        return (
          <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-blue-700 bg-blue-100">
            <Truck size={12} />
            Shipped
          </span>
        );
      case "COMPLETED":
        return (
          <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-emerald-700 bg-emerald-100">
            <CheckCircle2 size={12} />
            Completed
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-rose-700 bg-rose-100">
            <AlertCircle size={12} />
            {status}
          </span>
        );
    }
  };

  return (
    <>
      <Navbar />
      <main id="store" className="min-h-[75vh] bg-white mx-6">
        {loading || authLoading ? (
          <div
            role="status"
            aria-live="polite"
            className="min-h-[60vh] flex flex-col items-center justify-center py-16 text-slate-500 gap-3"
          >
            <div
              aria-hidden="true"
              className="h-8 w-8 rounded-full border-2 border-slate-200 border-t-green-600 animate-spin motion-reduce:animate-none"
            />
            <span className="text-sm font-medium">Loading your orders…</span>
          </div>
        ) : error ? (
          <div className="min-h-[60vh] flex items-center justify-center py-16">
            <div className="max-w-md w-full rounded-2xl border border-slate-200 bg-slate-50/60 p-8 text-center">
              <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-amber-200/80 bg-amber-50 text-amber-700">
                <AlertCircle size={22} aria-hidden="true" />
              </div>
              <h1 className="text-xl font-semibold text-slate-900">
                Unable to load orders
              </h1>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {error}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={fetchOrders}
                  className="inline-flex items-center gap-2 h-10 px-5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 hover:scale-103 active:scale-95 transition"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  <span>Retry</span>
                </button>
                <Link
                  href="/"
                  className="inline-flex items-center h-10 px-5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors"
                >
                  Back to Home
                </Link>
              </div>
              <p className="mt-5 text-xs text-slate-500">
                Need help?{" "}
                <a
                  href="mailto:sales@global-tech.in?subject=Orders%20Loading%20Issue"
                  className="inline-flex items-center gap-1 font-medium text-slate-700 hover:text-slate-900 underline"
                >
                  <Mail size={12} aria-hidden="true" />
                  sales@global-tech.in
                </a>
              </p>
            </div>
          </div>
        ) : orders.length > 0 ? (
          <div className="my-12 max-w-7xl mx-auto">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <PageTitle
                heading="My Orders"
                text={`Showing ${filteredOrders.length} of ${orders.length} orders`}
                path="/shop"
                linkText="Continue shopping"
              />
              <div className="flex flex-wrap gap-2 text-xs">
                {["ALL", "PAID", "PENDING", "SHIPPED", "COMPLETED"].map(
                  (st) => (
                    <button
                      type="button"
                      key={st}
                      onClick={() => setFilter(st)}
                      className={`px-3.5 py-1.5 rounded-full border transition ${
                        filter === st
                          ? "bg-slate-800 text-white border-slate-800"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      {st}
                    </button>
                  )
                )}
              </div>
            </div>

            {filteredOrders.length > 0 ? (
              <div className="overflow-x-auto mt-6">
                <table className="w-full max-w-6xl text-slate-600 table-auto border-separate border-spacing-y-6">
                  <thead>
                    <tr className="max-sm:text-sm text-slate-500 border-b border-slate-200">
                      <th className="text-left pb-3 font-medium">
                        Order &amp; Items
                      </th>
                      <th className="text-center pb-3 font-medium">Total</th>
                      <th className="text-left pb-3 font-medium max-md:hidden">
                        Address &amp; GSTIN
                      </th>
                      <th className="text-left pb-3 font-medium">Status</th>
                      <th className="text-right pb-3 font-medium">Invoice</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr
                        key={order.id}
                        className="text-sm bg-slate-50/50 rounded-lg"
                      >
                        <td className="py-4 pr-4">
                          <div className="flex items-center gap-2 font-medium text-slate-800">
                            <Receipt size={15} className="text-slate-400" />
                            <span>
                              {order.invoice_number || `Order #${order.id}`}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {new Date(order.created_at).toDateString()}
                          </p>
                          <div className="mt-2 space-y-1">
                            {order.items.map((item, idx) => (
                              <div
                                key={idx}
                                className="flex items-center gap-2 text-xs text-slate-600"
                              >
                                <span>
                                  {item.product_name} × {item.quantity}
                                </span>
                                <FeatureGate flag="product_reviews">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setRatingModal({
                                        orderId: order.id,
                                        productId: item.product_id,
                                        productName: item.product_name,
                                      })
                                    }
                                    className="text-green-600 hover:underline font-medium"
                                  >
                                    Rate
                                  </button>
                                </FeatureGate>
                              </div>
                            ))}
                          </div>
                        </td>

                        <td className="text-center font-semibold text-slate-800 py-4 px-3">
                          ₹{Number(order.total_amount).toLocaleString("en-IN")}
                        </td>

                        <td className="text-left max-md:hidden py-4 px-3 text-xs text-slate-500">
                          <p className="font-medium text-slate-700">
                            {order.company_name ||
                              `${order.first_name} ${order.last_name}`}
                          </p>
                          <p>
                            {order.shipping_city}, {order.shipping_state} -{" "}
                            {order.shipping_pincode}
                          </p>
                          {order.gstin && (
                            <p className="text-slate-600 font-medium mt-0.5">
                              GSTIN: {order.gstin}
                            </p>
                          )}
                        </td>

                        <td className="py-4 px-3">
                          {getStatusBadge(order.status)}
                        </td>

                        <td className="text-right py-4 pl-3">
                          <Link
                            href={`/order/${order.id}`}
                            className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-800"
                          >
                            View GST Invoice <ArrowRight size={14} />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="mt-10 rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 py-14 px-6 text-center">
                <p className="text-base font-semibold text-slate-800">
                  No {filter} orders found
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  None of your orders currently match this status filter.
                </p>
                <button
                  type="button"
                  onClick={() => setFilter("ALL")}
                  className="mt-5 inline-flex items-center gap-1.5 h-10 px-5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                  Show all orders
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="min-h-[65vh] flex items-center justify-center py-16">
            <div className="max-w-md w-full rounded-2xl border border-slate-200 bg-slate-50/50 p-10 text-center">
              <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500">
                <PackageOpen size={22} aria-hidden="true" />
              </div>
              <h1 className="text-2xl font-semibold text-slate-900">
                No orders yet
              </h1>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Once you complete a purchase, your GST invoices and software
                license keys will appear here.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/shop"
                  className="group inline-flex items-center gap-2 h-11 px-6 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 hover:scale-103 active:scale-95 transition"
                >
                  <span>Start Shopping</span>
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/rfq"
                  className="inline-flex items-center h-11 px-5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors"
                >
                  Request a Quote
                </Link>
              </div>
            </div>
          </div>
        )}

        <RatingModal
          ratingModal={ratingModal}
          setRatingModal={setRatingModal}
        />
      </main>
      <Footer />
    </>
  );
}
