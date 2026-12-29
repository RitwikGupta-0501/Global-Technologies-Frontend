"use client";

import React, { useState } from "react";
import Link from "next/link";
import axios from "axios";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Edit3,
  FileText,
  KeyRound,
  Loader2,
  LogOut,
  MapPin,
  Package,
  Plus,
  Receipt,
  Trash2,
  Truck,
  User as UserIcon,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { OpenAPI } from "@/api/core/OpenAPI";
import type { UserOutSchema } from "@/api/models/UserOutSchema";
import type { SavedAddressSchema } from "@/api/models/SavedAddressSchema";
import type { OrderOutSchema } from "@/api/models/OrderOutSchema";

export interface ProfileQuoteItem {
  id: number;
  product_name: string;
  quantity: number;
  status: "PENDING" | "QUOTED" | "ACCEPTED";
  created_at: string;
  estimated_total?: string | null;
}

type ProfileTab = "orders" | "quotes" | "settings";

const VALID_TABS = new Set<ProfileTab>(["orders", "quotes", "settings"]);

export function parseProfileTab(value: string | null): ProfileTab {
  if (value && VALID_TABS.has(value as ProfileTab)) {
    return value as ProfileTab;
  }
  return "orders";
}

interface ProfileViewProps {
  user: UserOutSchema;
  addresses: SavedAddressSchema[];
  orders?: OrderOutSchema[];
  quotes?: ProfileQuoteItem[];
  initialTab?: ProfileTab;
  addressesLoading?: boolean;
  addressesError?: string | null;
  ordersLoading?: boolean;
  ordersError?: string | null;
  isDemo?: boolean;
  onLogout: () => Promise<void> | void;
  onLogoutAll: () => Promise<void> | void;
}

const TABS: { id: ProfileTab; label: string }[] = [
  { id: "orders", label: "Orders" },
  { id: "quotes", label: "Quotes" },
  { id: "settings", label: "Settings" },
];

export default function ProfileView({
  user: initialUser,
  addresses: initialAddresses,
  orders = [],
  quotes = [],
  initialTab = "orders",
  addressesLoading = false,
  addressesError = null,
  ordersLoading = false,
  ordersError = null,
  isDemo = false,
  onLogout,
  onLogoutAll,
}: ProfileViewProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>(initialTab);

  // Local editable state (live persistence ready once backend PATCH/POST/DELETE endpoints exist)
  const [user, setUser] = useState<UserOutSchema>(initialUser);
  const [addresses, setAddresses] =
    useState<SavedAddressSchema[]>(initialAddresses);

  // Account edit state
  const [editingAccount, setEditingAccount] = useState(false);
  const [accountDraft, setAccountDraft] = useState({
    first_name: initialUser.first_name || "",
    last_name: initialUser.last_name || "",
    company_name: initialUser.company_name || "",
  });

  // Address edit / add / delete confirm state
  const [editingAddressId, setEditingAddressId] = useState<
    number | "new" | null
  >(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<number | null>(null);
  const [addressDraft, setAddressDraft] = useState({
    type: "Billing",
    full_name: "",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    pincode: "",
    is_default: false,
  });

  // Security / Change password state (collapsed behind explicit CTA button)
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [logoutOtherDevices, setLogoutOtherDevices] = useState(true);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [logoutAllLoading, setLogoutAllLoading] = useState(false);

  const handleTabChange = (nextTab: ProfileTab) => {
    setActiveTab(nextTab);
    setConfirmDeleteId(null);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (nextTab === "orders") {
        url.searchParams.delete("tab");
      } else {
        url.searchParams.set("tab", nextTab);
      }
      window.history.replaceState({}, "", url.toString());
    }
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + dir + TABS.length) % TABS.length;
    const nextTab = TABS[nextIndex].id;
    handleTabChange(nextTab);
    document.getElementById(`profile-tab-${nextTab}`)?.focus();
  };

  const closeChangePassword = () => {
    setShowChangePassword(false);
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
  };

  const passwordsMismatch =
    confirmPassword.length > 0 && newPassword !== confirmPassword;

  const fullName =
    `${user.first_name || ""} ${user.last_name || ""}`.trim() || "Account User";
  const initials = fullName
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase() || "")
    .slice(0, 2)
    .join("");

  const startEditAccount = () => {
    setAccountDraft({
      first_name: user.first_name || "",
      last_name: user.last_name || "",
      company_name: user.company_name || "",
    });
    setEditingAccount(true);
  };

  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isDemo) {
      toast.info(
        "Profile editing requires PATCH /api/auth/me on the backend. Contact sales@global-tech.in to update for now."
      );
      setEditingAccount(false);
      return;
    }
    setUser((prev) => ({
      ...prev,
      first_name: accountDraft.first_name.trim(),
      last_name: accountDraft.last_name.trim(),
      company_name: accountDraft.company_name.trim() || null,
    }));
    setEditingAccount(false);
    toast.success("Account details updated (demo mode).");
  };

  const startAddAddress = () => {
    setConfirmDeleteId(null);
    setAddressDraft({
      type: "Shipping",
      full_name: fullName,
      address_line1: "",
      address_line2: "",
      city: "",
      state: "",
      pincode: "",
      is_default: addresses.length === 0,
    });
    setEditingAddressId("new");
  };

  const startEditAddress = (addr: SavedAddressSchema) => {
    setConfirmDeleteId(null);
    setAddressDraft({
      type: addr.type,
      full_name: addr.full_name,
      address_line1: addr.address_line1,
      address_line2: addr.address_line2 || "",
      city: addr.city,
      state: addr.state,
      pincode: addr.pincode,
      is_default: addr.is_default,
    });
    setEditingAddressId(addr.id);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isDemo) {
      toast.info(
        "Saving addresses directly requires POST/PATCH /api/orders/my-addresses on the backend."
      );
      setEditingAddressId(null);
      return;
    }

    if (editingAddressId === "new") {
      const nextId = Math.max(0, ...addresses.map((a) => a.id)) + 1;
      const nextAddr: SavedAddressSchema = { id: nextId, ...addressDraft };
      setAddresses((prev) => {
        const base = nextAddr.is_default
          ? prev.map((a) => ({ ...a, is_default: false }))
          : prev;
        return [...base, nextAddr];
      });
      toast.success("Address added (demo mode).");
    } else if (typeof editingAddressId === "number") {
      setAddresses((prev) =>
        prev.map((a) => {
          if (a.id === editingAddressId) {
            return { id: a.id, ...addressDraft };
          }
          return addressDraft.is_default ? { ...a, is_default: false } : a;
        })
      );
      toast.success("Address updated (demo mode).");
    }
    setEditingAddressId(null);
  };

  const handleDeleteAddress = (id: number) => {
    setConfirmDeleteId(null);
    if (!isDemo) {
      toast.info(
        "Deleting addresses requires DELETE /api/orders/my-addresses on the backend."
      );
      return;
    }
    setAddresses((prev) => prev.filter((a) => a.id !== id));
    toast.success("Address removed (demo mode).");
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New password and confirmation do not match.");
      return;
    }

    if (isDemo) {
      toast.success("Demo mode: password change request simulated.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setShowChangePassword(false);
      return;
    }

    setPasswordLoading(true);
    try {
      await axios.post(
        `${OpenAPI.BASE}/api/auth/change-password`,
        {
          current_password: currentPassword,
          new_password: newPassword,
          confirm_password: confirmPassword,
          logout_other_devices: logoutOtherDevices,
        },
        {
          withCredentials: true,
          headers: { "X-Requested-With": "XMLHttpRequest" },
        }
      );
      toast.success("Password updated successfully.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setShowChangePassword(false);
    } catch (error: unknown) {
      const err = error as {
        response?: { data?: { detail?: string; message?: string } };
      };
      const msg =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        "Could not update password. Please verify your current password.";
      toast.error(msg);
    } finally {
      setPasswordLoading(false);
    }
  };

  const handleLogoutAll = async () => {
    if (isDemo) {
      toast.info("Demo mode: signed out of all devices (simulated).");
      return;
    }
    setLogoutAllLoading(true);
    try {
      await onLogoutAll();
    } finally {
      setLogoutAllLoading(false);
    }
  };

  const getOrderBadge = (status: string) => {
    switch (status.toUpperCase()) {
      case "PAID":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-green-50 border border-green-200/70 px-2.5 py-0.5 text-xs font-medium text-green-700">
            <Check size={12} aria-hidden="true" /> Paid
          </span>
        );
      case "PENDING":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200/70 px-2.5 py-0.5 text-xs font-medium text-amber-700">
            <Clock size={12} aria-hidden="true" /> Pending
          </span>
        );
      case "SHIPPED":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200/70 px-2.5 py-0.5 text-xs font-medium text-blue-700">
            <Truck size={12} aria-hidden="true" /> Shipped
          </span>
        );
      case "COMPLETED":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
            <CheckCircle2 size={12} aria-hidden="true" /> Completed
          </span>
        );
      case "FAILED":
      case "CANCELLED":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-red-50 border border-red-200/70 px-2.5 py-0.5 text-xs font-medium text-red-700">
            <AlertCircle size={12} aria-hidden="true" />{" "}
            {status.charAt(0).toUpperCase() + status.slice(1).toLowerCase()}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
            {status}
          </span>
        );
    }
  };

  const getQuoteBadge = (status: ProfileQuoteItem["status"]) => {
    if (status === "ACCEPTED") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200/70 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
          <CheckCircle2 size={12} aria-hidden="true" /> Accepted
        </span>
      );
    }
    if (status === "QUOTED") {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 border border-blue-200/70 px-2.5 py-0.5 text-xs font-medium text-blue-700">
          <FileText size={12} aria-hidden="true" /> Quoted
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200/70 px-2.5 py-0.5 text-xs font-medium text-amber-700">
        <Clock size={12} aria-hidden="true" /> Pending Review
      </span>
    );
  };

  return (
    <main id="store" className="bg-white min-h-[70vh]">
      {/* Header + Tabs */}
      <header className="border-b border-slate-100 bg-slate-50/70">
        <div className="max-w-5xl mx-auto px-6 pt-10 sm:pt-12 pb-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="flex items-center gap-4 min-w-0">
              <div className="h-14 w-14 shrink-0 rounded-2xl bg-slate-900 text-white text-lg font-semibold flex items-center justify-center">
                {initials || <UserIcon size={22} aria-hidden="true" />}
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 truncate">
                    {fullName}
                  </h1>
                  {isDemo && (
                    <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-800">
                      Demo Preview
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600 truncate mt-0.5">
                  {user.email}
                  {user.company_name ? ` · ${user.company_name}` : ""}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                if (isDemo) {
                  toast.info("Demo mode: sign out simulated.");
                } else {
                  void onLogout();
                }
              }}
              className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 transition-colors shrink-0"
            >
              <LogOut size={15} aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>

          {/* Orders / Quotes / Settings tab strip */}
          <div
            role="tablist"
            aria-label="Profile sections"
            className="mt-8 inline-flex rounded-lg bg-slate-200/70 p-1 gap-0.5"
          >
            {TABS.map((tab, index) => {
              const selected = activeTab === tab.id;
              const count =
                tab.id === "orders" && !ordersLoading && orders.length > 0
                  ? orders.length
                  : tab.id === "quotes" && quotes.length > 0
                    ? quotes.length
                    : null;
              return (
                <button
                  key={tab.id}
                  id={`profile-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`profile-panel-${tab.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => handleTabChange(tab.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, index)}
                  className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 ${
                    selected
                      ? "bg-white text-slate-900 shadow-xs"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <span>{tab.label}</span>
                  {count !== null && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-semibold leading-none tabular-nums ${
                        selected
                          ? "bg-slate-100 text-slate-700"
                          : "bg-slate-300/60 text-slate-600"
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Active Tab Content */}
      <div className="max-w-5xl mx-auto px-6 py-10 sm:py-12">
        {activeTab === "orders" && (
          <section
            id="profile-panel-orders"
            role="tabpanel"
            aria-labelledby="profile-tab-orders"
            className="space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Order History
                </h2>
                <p className="text-sm text-slate-500">
                  View GST invoices and digital license fulfillment status.
                </p>
              </div>
              <Link
                href="/shop"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-green-600 hover:text-green-700"
              >
                <span>Browse Catalog</span>
                <ArrowRight
                  size={14}
                  className="group-hover:translate-x-0.5 transition-transform"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {ordersLoading ? (
              <div className="py-12 flex items-center justify-center gap-2 text-sm text-slate-500">
                <Loader2
                  size={16}
                  className="animate-spin text-green-600"
                  aria-hidden="true"
                />
                <span>Loading your orders…</span>
              </div>
            ) : ordersError ? (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-2.5 text-sm text-amber-800">
                <AlertCircle
                  size={16}
                  className="mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <span>{ordersError}</span>
              </div>
            ) : orders.length > 0 ? (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-300 transition-colors"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900">
                          <Receipt
                            size={15}
                            className="text-slate-400"
                            aria-hidden="true"
                          />
                          {order.invoice_number || `Order #${order.id}`}
                        </span>
                        {getOrderBadge(order.status)}
                      </div>
                      <p className="text-xs text-slate-500">
                        {new Date(order.created_at).toDateString()}
                        {order.gstin ? ` · GSTIN: ${order.gstin}` : ""}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-700">
                        {order.items
                          .map((i) => `${i.product_name} × ${i.quantity}`)
                          .join(", ")}
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0">
                      <span className="text-base font-semibold text-slate-900">
                        ₹{Number(order.total_amount).toLocaleString("en-IN")}
                      </span>
                      <Link
                        href={`/order/${order.id}`}
                        className="group inline-flex items-center gap-1 text-xs font-medium text-green-700 hover:underline"
                      >
                        <span>View Invoice</span>
                        <ArrowRight
                          size={13}
                          className="group-hover:translate-x-0.5 transition-transform"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 py-14 px-6 text-center">
                <Package
                  size={28}
                  className="mx-auto text-slate-400 mb-3"
                  aria-hidden="true"
                />
                <p className="text-sm font-semibold text-slate-800">
                  No orders yet
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Your GST invoices and digital license keys will appear here
                  after checkout.
                </p>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1.5 mt-5 h-10 px-5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                  <span>Start Shopping</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            )}
          </section>
        )}

        {activeTab === "quotes" && (
          <section
            id="profile-panel-quotes"
            role="tabpanel"
            aria-labelledby="profile-tab-quotes"
            className="space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Volume Quotes (RFQ)
                </h2>
                <p className="text-sm text-slate-500">
                  Track custom enterprise and fleet quote requests.
                </p>
              </div>
              <Link
                href="/rfq"
                className="group inline-flex items-center gap-1.5 h-10 px-4 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-medium hover:bg-slate-800 hover:scale-103 active:scale-95 transition"
              >
                <Plus size={14} aria-hidden="true" />
                <span>New Quote Request</span>
              </Link>
            </div>

            {quotes.length > 0 ? (
              <div className="space-y-4">
                {quotes.map((quote) => (
                  <div
                    key={quote.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-slate-300 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="text-sm font-semibold text-slate-900">
                          {quote.product_name}
                        </span>
                        {getQuoteBadge(quote.status)}
                      </div>
                      <p className="text-xs text-slate-500">
                        RFQ #{quote.id} · {quote.quantity} seats/units ·{" "}
                        {new Date(quote.created_at).toDateString()}
                      </p>
                    </div>
                    <div className="text-sm font-semibold text-slate-900 shrink-0">
                      {quote.estimated_total
                        ? `₹${Number(quote.estimated_total).toLocaleString("en-IN")}`
                        : "Awaiting pricing"}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/50 py-14 px-6 text-center">
                <FileText
                  size={28}
                  className="mx-auto text-slate-400 mb-3"
                  aria-hidden="true"
                />
                <p className="text-sm font-semibold text-slate-800">
                  No quotes available yet
                </p>
                <p className="mt-1 text-xs text-slate-500 max-w-md mx-auto">
                  {isDemo
                    ? "Submitted quote requests will appear here."
                    : "Quote history will appear here once the quotes listing endpoint is connected. You can still submit new requests anytime."}
                </p>
                <Link
                  href="/rfq"
                  className="inline-flex items-center gap-1.5 mt-5 h-10 px-5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors"
                >
                  <span>Request a Custom Quote</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            )}
          </section>
        )}

        {activeTab === "settings" && (
          <div
            id="profile-panel-settings"
            role="tabpanel"
            aria-labelledby="profile-tab-settings"
            className="space-y-6"
          >
            {/* 1. Account Details */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-lg border border-emerald-200/70 bg-emerald-50 text-emerald-700 flex items-center justify-center">
                    <UserIcon size={17} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-slate-900">
                      Account Details
                    </h2>
                    <p className="text-xs text-slate-500">
                      Your registered storefront profile
                    </p>
                  </div>
                </div>
                {!editingAccount && (
                  <button
                    type="button"
                    onClick={startEditAccount}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors"
                  >
                    <Edit3 size={13} aria-hidden="true" />
                    <span>Edit</span>
                  </button>
                )}
              </div>

              {editingAccount ? (
                <form onSubmit={handleSaveAccount} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="edit-first-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                      >
                        First Name
                      </label>
                      <input
                        id="edit-first-name"
                        type="text"
                        required
                        value={accountDraft.first_name}
                        onChange={(e) =>
                          setAccountDraft((prev) => ({
                            ...prev,
                            first_name: e.target.value,
                          }))
                        }
                        className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="edit-last-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                      >
                        Last Name
                      </label>
                      <input
                        id="edit-last-name"
                        type="text"
                        value={accountDraft.last_name}
                        onChange={(e) =>
                          setAccountDraft((prev) => ({
                            ...prev,
                            last_name: e.target.value,
                          }))
                        }
                        className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="edit-company"
                      className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="edit-company"
                      type="text"
                      value={accountDraft.company_name}
                      onChange={(e) =>
                        setAccountDraft((prev) => ({
                          ...prev,
                          company_name: e.target.value,
                        }))
                      }
                      className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400"
                    />
                  </div>
                  <div className="flex items-center gap-2.5 pt-1">
                    <button
                      type="submit"
                      className="h-9 px-4 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-medium hover:bg-slate-800 transition-colors"
                    >
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingAccount(false)}
                      className="h-9 px-4 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div className="rounded-xl bg-slate-50/70 border border-slate-100 p-4">
                    <dt className="text-xs font-medium text-slate-500">
                      Full Name
                    </dt>
                    <dd className="mt-1 font-medium text-slate-900">
                      {fullName}
                    </dd>
                  </div>
                  <div className="rounded-xl bg-slate-50/70 border border-slate-100 p-4">
                    <dt className="text-xs font-medium text-slate-500">
                      Email Address
                    </dt>
                    <dd className="mt-1 font-medium text-slate-900 break-all">
                      {user.email}
                    </dd>
                  </div>
                  <div className="sm:col-span-2 rounded-xl bg-slate-50/70 border border-slate-100 p-4 flex items-center gap-3">
                    <Building2
                      size={16}
                      className="text-slate-400 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs font-medium text-slate-500">
                        Company / Organization
                      </dt>
                      <dd className="mt-0.5 font-medium text-slate-900">
                        {user.company_name || "Not specified"}
                      </dd>
                    </div>
                  </div>
                </dl>
              )}
            </section>

            {/* 2. Saved Addresses */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-lg border border-blue-200/70 bg-blue-50 text-blue-700 flex items-center justify-center">
                    <MapPin size={17} aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-base font-semibold text-slate-900">
                      Saved Addresses
                    </h2>
                    <p className="text-xs text-slate-500">
                      Manage billing and shipping addresses
                    </p>
                  </div>
                </div>
                {editingAddressId === null && (
                  <button
                    type="button"
                    onClick={startAddAddress}
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors"
                  >
                    <Plus size={13} aria-hidden="true" />
                    <span>Add Address</span>
                  </button>
                )}
              </div>

              {editingAddressId !== null && (
                <form
                  onSubmit={handleSaveAddress}
                  className="mb-6 rounded-xl border border-slate-200 bg-slate-50/60 p-5 space-y-4"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-slate-900">
                      {editingAddressId === "new"
                        ? "Add New Address"
                        : "Edit Address"}
                    </p>
                    <button
                      type="button"
                      onClick={() => setEditingAddressId(null)}
                      aria-label="Cancel address form"
                      className="text-slate-400 hover:text-slate-700"
                    >
                      <X size={16} />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="sm:col-span-2 space-y-1">
                      <label
                        htmlFor="addr-full-name"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                      >
                        Recipient / Company
                      </label>
                      <input
                        id="addr-full-name"
                        type="text"
                        required
                        placeholder="Recipient or company name"
                        value={addressDraft.full_name}
                        onChange={(e) =>
                          setAddressDraft((prev) => ({
                            ...prev,
                            full_name: e.target.value,
                          }))
                        }
                        className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                      />
                    </div>
                    <div className="space-y-1">
                      <label
                        htmlFor="addr-type"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                      >
                        Type
                      </label>
                      <select
                        id="addr-type"
                        value={addressDraft.type}
                        onChange={(e) =>
                          setAddressDraft((prev) => ({
                            ...prev,
                            type: e.target.value,
                          }))
                        }
                        className="w-full h-10 px-3 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                      >
                        <option value="Billing">Billing</option>
                        <option value="Shipping">Shipping</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="addr-line1"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                    >
                      Address Line 1
                    </label>
                    <input
                      id="addr-line1"
                      type="text"
                      required
                      placeholder="Street address, building, floor"
                      value={addressDraft.address_line1}
                      onChange={(e) =>
                        setAddressDraft((prev) => ({
                          ...prev,
                          address_line1: e.target.value,
                        }))
                      }
                      className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="addr-line2"
                      className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                    >
                      Address Line 2 (Optional)
                    </label>
                    <input
                      id="addr-line2"
                      type="text"
                      placeholder="Area, landmark"
                      value={addressDraft.address_line2}
                      onChange={(e) =>
                        setAddressDraft((prev) => ({
                          ...prev,
                          address_line2: e.target.value,
                        }))
                      }
                      className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label
                        htmlFor="addr-city"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                      >
                        City
                      </label>
                      <input
                        id="addr-city"
                        type="text"
                        required
                        placeholder="City"
                        value={addressDraft.city}
                        onChange={(e) =>
                          setAddressDraft((prev) => ({
                            ...prev,
                            city: e.target.value,
                          }))
                        }
                        className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                      />
                    </div>
                    <div className="space-y-1">
                      <label
                        htmlFor="addr-state"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                      >
                        State
                      </label>
                      <input
                        id="addr-state"
                        type="text"
                        required
                        placeholder="State"
                        value={addressDraft.state}
                        onChange={(e) =>
                          setAddressDraft((prev) => ({
                            ...prev,
                            state: e.target.value,
                          }))
                        }
                        className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                      />
                    </div>
                    <div className="space-y-1">
                      <label
                        htmlFor="addr-pincode"
                        className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500"
                      >
                        PIN Code
                      </label>
                      <input
                        id="addr-pincode"
                        type="text"
                        required
                        inputMode="numeric"
                        placeholder="6-digit PIN"
                        value={addressDraft.pincode}
                        onChange={(e) =>
                          setAddressDraft((prev) => ({
                            ...prev,
                            pincode: e.target.value,
                          }))
                        }
                        className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                      />
                    </div>
                  </div>
                  <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={addressDraft.is_default}
                      onChange={(e) =>
                        setAddressDraft((prev) => ({
                          ...prev,
                          is_default: e.target.checked,
                        }))
                      }
                      className="h-4 w-4 rounded border-slate-300 accent-green-600"
                    />
                    <span>Set as default address</span>
                  </label>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="submit"
                      className="h-9 px-4 rounded-lg bg-slate-900 text-white text-xs sm:text-sm font-medium hover:bg-slate-800 transition-colors"
                    >
                      Save Address
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingAddressId(null)}
                      className="h-9 px-4 rounded-lg border border-slate-200 bg-white text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {addressesLoading ? (
                <div className="py-8 flex items-center justify-center gap-2 text-sm text-slate-500">
                  <Loader2
                    size={16}
                    className="animate-spin text-green-600"
                    aria-hidden="true"
                  />
                  <span>Loading saved addresses…</span>
                </div>
              ) : addressesError ? (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-start gap-2.5 text-sm text-amber-800">
                  <AlertCircle
                    size={16}
                    className="mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{addressesError}</span>
                </div>
              ) : addresses.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((addr) => (
                    <div
                      key={addr.id}
                      className="rounded-xl border border-slate-200 bg-slate-50/40 p-4 text-sm space-y-2 flex flex-col justify-between"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-slate-900 truncate">
                            {addr.full_name}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            <span className="rounded-full bg-slate-100 border border-slate-200 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-600">
                              {addr.type}
                            </span>
                            {addr.is_default && (
                              <span className="rounded-full bg-green-50 border border-green-200/70 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-green-700">
                                Default
                              </span>
                            )}
                          </div>
                        </div>
                        <p className="text-slate-600 text-xs leading-relaxed">
                          {addr.address_line1}
                          {addr.address_line2 ? `, ${addr.address_line2}` : ""}
                        </p>
                        <p className="text-slate-600 text-xs">
                          {addr.city}, {addr.state} — {addr.pincode}
                        </p>
                      </div>
                      <div className="pt-2.5 border-t border-slate-200/70 flex items-center justify-between gap-3">
                        {confirmDeleteId === addr.id ? (
                          <div className="flex items-center justify-between gap-2 w-full">
                            <span className="text-xs font-medium text-red-700">
                              Remove this address?
                            </span>
                            <div className="flex items-center gap-2 shrink-0">
                              <button
                                type="button"
                                onClick={() => handleDeleteAddress(addr.id)}
                                className="rounded-md bg-red-600 px-2.5 py-1 text-xs font-medium text-white hover:bg-red-700 transition-colors"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => startEditAddress(addr)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-slate-700 hover:text-slate-900"
                            >
                              <Edit3 size={12} aria-hidden="true" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(addr.id)}
                              className="inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:text-red-700"
                            >
                              <Trash2 size={12} aria-hidden="true" />
                              <span>Remove</span>
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/50 py-8 px-4 text-center">
                  <p className="text-sm font-medium text-slate-700">
                    No saved addresses yet
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Click Add Address above or save one automatically during
                    checkout.
                  </p>
                </div>
              )}
            </section>

            {/* 3. Security & Password (action-initiated, links cleanly to forgot-password) */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 space-y-5">
              <div className="flex items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg border border-amber-200/70 bg-amber-50 text-amber-700 flex items-center justify-center">
                  <KeyRound size={17} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Security &amp; Password
                  </h2>
                  <p className="text-xs text-slate-500">
                    Manage your password and active browser sessions
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-y border-slate-100">
                <div>
                  <p className="text-sm font-medium text-slate-900">Password</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Change your password by verifying your current one, or{" "}
                    <Link
                      href="/auth?tab=forgot"
                      className="font-medium text-slate-700 underline hover:text-slate-900"
                    >
                      reset via email
                    </Link>
                    .
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    showChangePassword
                      ? closeChangePassword()
                      : setShowChangePassword(true)
                  }
                  className="inline-flex items-center justify-center gap-1.5 h-9 px-4 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-medium text-slate-800 hover:bg-slate-50 transition-colors shrink-0"
                >
                  <KeyRound size={13} aria-hidden="true" />
                  <span>
                    {showChangePassword ? "Cancel" : "Change Password"}
                  </span>
                </button>
              </div>

              {showChangePassword && (
                <form
                  onSubmit={handleChangePassword}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-5 space-y-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="profile-current-password"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                      >
                        Current Password
                      </label>
                      <Link
                        href="/auth?tab=forgot"
                        className="text-xs font-medium text-green-700 hover:underline"
                      >
                        Forgot password?
                      </Link>
                    </div>
                    <input
                      id="profile-current-password"
                      type="password"
                      autoComplete="current-password"
                      required
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter current password"
                      className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="profile-new-password"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                      >
                        New Password
                      </label>
                      <input
                        id="profile-new-password"
                        type="password"
                        autoComplete="new-password"
                        required
                        minLength={8}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="At least 8 characters"
                        className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:border-slate-400"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="profile-confirm-password"
                        className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
                      >
                        Confirm New Password
                      </label>
                      <input
                        id="profile-confirm-password"
                        type="password"
                        autoComplete="new-password"
                        required
                        minLength={8}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter new password"
                        aria-invalid={passwordsMismatch}
                        className={`w-full h-10 px-3.5 rounded-lg border bg-white text-sm text-slate-900 focus:outline-none ${
                          passwordsMismatch
                            ? "border-red-300 focus:border-red-400"
                            : "border-slate-200 focus:border-slate-400"
                        }`}
                      />
                      {passwordsMismatch && (
                        <p className="text-xs text-red-600">
                          Passwords do not match.
                        </p>
                      )}
                    </div>
                  </div>

                  <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={logoutOtherDevices}
                      onChange={(e) => setLogoutOtherDevices(e.target.checked)}
                      className="h-4 w-4 rounded border-slate-300 accent-green-600"
                    />
                    <span>Sign out of all other devices after changing</span>
                  </label>

                  <div>
                    <button
                      type="submit"
                      disabled={passwordLoading}
                      className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition-colors disabled:opacity-60"
                    >
                      {passwordLoading ? (
                        <>
                          <Loader2
                            size={14}
                            className="animate-spin"
                            aria-hidden="true"
                          />
                          <span>Updating…</span>
                        </>
                      ) : (
                        <span>Update Password</span>
                      )}
                    </button>
                  </div>
                </form>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    Active sessions
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Revoke access across all browsers and devices signed into
                    this account.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={logoutAllLoading}
                  onClick={handleLogoutAll}
                  className="inline-flex items-center justify-center gap-2 h-9 px-4 rounded-lg border border-red-200 bg-red-50 text-red-700 text-xs sm:text-sm font-medium hover:bg-red-100 transition-colors shrink-0 disabled:opacity-60"
                >
                  {logoutAllLoading ? (
                    <Loader2
                      size={14}
                      className="animate-spin"
                      aria-hidden="true"
                    />
                  ) : (
                    <LogOut size={14} aria-hidden="true" />
                  )}
                  <span>Sign out all devices</span>
                </button>
              </div>
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
