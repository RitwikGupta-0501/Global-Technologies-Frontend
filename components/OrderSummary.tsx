"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PlusIcon, SquarePenIcon, Lock } from "lucide-react";
import { toast } from "sonner";
import AddressModal, { LocalAddress } from "./AddressModal";
import { useAuth } from "~/context/AuthContext";
import { useCart } from "~/context/CartContext";
import { FeatureGate } from "~/context/FeatureGateContext";
import { DefaultService } from "@/api/services/DefaultService";
import { ApiError } from "@/api/core/ApiError";

const GSTIN_REGEX =
  /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/;

interface RazorpayResponse {
  razorpay_order_id: string;
  razorpay_payment_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  handler: (response: RazorpayResponse) => void;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  theme: {
    color: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
}

interface RazorpayInstance {
  open: () => void;
}

declare global {
  interface Window {
    Razorpay: new (options: RazorpayOptions) => RazorpayInstance;
  }
}

const OrderSummary = () => {
  const router = useRouter();
  const { user, isLoading: isAuthLoading } = useAuth();
  const { cart, cartTotal, clearCart, formatPrice } = useCart();

  const [paymentMethod, setPaymentMethod] = useState<
    "RAZORPAY" | "COD" | "STRIPE"
  >("RAZORPAY");
  const [addressList, setAddressList] = useState<LocalAddress[]>([]);
  const [selectedAddress, setSelectedAddress] = useState<LocalAddress | null>(
    null
  );
  const [showAddressModal, setShowAddressModal] = useState(false);

  // B2B Contact & GSTIN fields
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [gstin, setGstin] = useState("");
  const [sameAsBilling, setSameAsBilling] = useState(true);
  const [saveInfo, setSaveInfo] = useState(true);
  const [shippingAddr, setShippingAddr] = useState({
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    pincode: "",
  });

  // Gated Coupon state
  const [couponCodeInput, setCouponCodeInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) return;
    setFirstName((prev) => prev || user.first_name || "");
    setLastName((prev) => prev || user.last_name || "");
    setEmail((prev) => prev || user.email || "");
    setCompanyName((prev) => prev || user.company_name || "");

    DefaultService.orderApiGetMyAddresses()
      .then((addresses) => {
        if (Array.isArray(addresses) && addresses.length > 0) {
          setAddressList(addresses);
          const def =
            addresses.find((a) => a.is_default) || addresses[0];
          setSelectedAddress(def);
        }
      })
      .catch(() => {
        // Non-blocking if user has no saved addresses yet
      });
  }, [user]);

  const handleAddAddress = (addr: LocalAddress) => {
    setAddressList((prev) => [addr, ...prev]);
    setSelectedAddress(addr);
  };

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCodeInput.trim()) return;
    toast.info("Coupon validation endpoint is not enabled yet.");
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!user) {
      toast.error("Please sign in to complete your order.");
      router.push("/auth?redirect=/cart");
      return;
    }

    if (paymentMethod !== "RAZORPAY") {
      toast.info(`${paymentMethod} checkout is not enabled on the backend yet.`);
      return;
    }

    const fixedItems = cart
      .filter((item) => item.price_type === "fixed")
      .map((item) => ({
        product_id: item.id,
        quantity: item.qty,
      }));

    if (fixedItems.length === 0) {
      toast.error("Your cart has no fixed-price items for online checkout.");
      return;
    }

    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim()) {
      toast.error("Please fill in your name, email, and phone number.");
      return;
    }

    const trimmedGstin = gstin.trim().toUpperCase();
    if (trimmedGstin && !GSTIN_REGEX.test(trimmedGstin)) {
      toast.error(
        "Invalid GSTIN format. Must be 15 characters (e.g. 29ABCDE1234F1Z5)."
      );
      return;
    }

    if (!selectedAddress) {
      toast.error("Please select or add a billing address.");
      return;
    }

    if (
      !sameAsBilling &&
      (!shippingAddr.address_line1.trim() ||
        !shippingAddr.city.trim() ||
        !shippingAddr.state.trim() ||
        !/^\d{6}$/.test(shippingAddr.pincode.trim()))
    ) {
      toast.error("Please enter a complete shipping address with a 6-digit PIN.");
      return;
    }

    setLoading(true);
    try {
      const idempotencyKey =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `idemp_${Date.now()}`;

      const billingPayload = {
        address_line1: selectedAddress.address_line1,
        address_line2: selectedAddress.address_line2 || "",
        city: selectedAddress.city,
        state: selectedAddress.state,
        pincode: selectedAddress.pincode,
      };

      const shippingPayload = sameAsBilling
        ? billingPayload
        : {
            address_line1: shippingAddr.address_line1.trim(),
            address_line2: shippingAddr.address_line2.trim(),
            city: shippingAddr.city.trim(),
            state: shippingAddr.state.trim(),
            pincode: shippingAddr.pincode.trim(),
          };

      const orderData = await DefaultService.orderApiInitiateOrder({
        idempotency_key: idempotencyKey,
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        company_name: companyName.trim(),
        gstin: trimmedGstin,
        save_info: saveInfo,
        billing_address: billingPayload,
        shipping_address: shippingPayload,
        items: fixedItems,
      });

      if (!window.Razorpay) {
        toast.error(
          "Payment gateway SDK is still loading. Please refresh and try again."
        );
        setLoading(false);
        return;
      }

      const options: RazorpayOptions = {
        key: orderData.key_id,
        amount:
          (orderData as { amount_paise?: number; amount: number })
            .amount_paise ?? Math.round(Number(orderData.amount) * 100),
        currency: orderData.currency,
        name: "Global Technologies",
        description: `Order #${orderData.order_id}`,
        order_id: orderData.razorpay_order_id,
        handler: async (response: RazorpayResponse) => {
          try {
            await DefaultService.orderApiVerifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            toast.success("Payment Successful!");
            clearCart();
            router.push(`/order/${orderData.order_id}`);
          } catch {
            toast.error(
              "Payment verification failed. Please check My Orders or contact support."
            );
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: `${firstName.trim()} ${lastName.trim()}`,
          email: email.trim(),
          contact: phone.trim(),
        },
        theme: {
          color: "#1e293b",
        },
        modal: {
          ondismiss: () => {
            setLoading(false);
            toast.info(
              "Payment window closed. Your order is reserved and can be retried."
            );
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      setLoading(false);
      if (error instanceof ApiError) {
        toast.error(
          `Checkout failed: ${error.body?.message || error.statusText}`
        );
      } else {
        toast.error("Unable to initiate checkout. Please try again.");
      }
    }
  };

  return (
    <div className="w-full max-w-lg lg:max-w-[380px] bg-slate-50/50 border border-slate-200 text-slate-600 text-sm rounded-xl p-6 sm:p-7">
      <h2 className="text-xl font-medium text-slate-800">Payment Summary</h2>

      {!isAuthLoading && !user ? (
        <div className="my-5 p-4 bg-white border border-slate-200 rounded-lg space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-medium">
            <Lock size={16} className="text-indigo-500" />
            <span>Sign in required to checkout</span>
          </div>
          <p className="text-xs text-slate-500">
            Log in with your Global-Tech account to access saved GSTIN details,
            addresses, and Razorpay checkout.
          </p>
          <Link
            href="/auth?redirect=/cart"
            className="block w-full text-center bg-indigo-500 hover:bg-indigo-600 text-white py-2.5 rounded-md font-medium transition"
          >
            Sign In to Continue
          </Link>
        </div>
      ) : (
        <form onSubmit={handlePlaceOrder} className="space-y-4 mt-4">
          {/* Payment Method */}
          <div>
            <p className="text-slate-400 text-xs mb-2">Payment Method</p>
            <div className="space-y-1.5">
              <label className="flex gap-2 items-center cursor-pointer text-slate-700">
                <input
                  type="radio"
                  name="payment"
                  checked={paymentMethod === "RAZORPAY"}
                  onChange={() => setPaymentMethod("RAZORPAY")}
                  className="accent-slate-800"
                />
                <span>Razorpay (UPI, Cards, NetBanking)</span>
              </label>

              <FeatureGate flag="cod_payment">
                <label className="flex gap-2 items-center cursor-pointer text-slate-700">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "COD"}
                    onChange={() => setPaymentMethod("COD")}
                    className="accent-slate-800"
                  />
                  <span>Cash on Delivery (COD)</span>
                </label>
              </FeatureGate>

              <FeatureGate flag="stripe_payment">
                <label className="flex gap-2 items-center cursor-pointer text-slate-700">
                  <input
                    type="radio"
                    name="payment"
                    checked={paymentMethod === "STRIPE"}
                    onChange={() => setPaymentMethod("STRIPE")}
                    className="accent-slate-800"
                  />
                  <span>Stripe Payment</span>
                </label>
              </FeatureGate>
            </div>
          </div>

          {/* Buyer & B2B GSTIN */}
          <div className="pt-3 border-t border-slate-200 space-y-2.5">
            <p className="text-slate-400 text-xs">Buyer &amp; GSTIN Details</p>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="First Name *"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                className="border border-slate-300 bg-white px-3 py-2 rounded text-xs outline-none focus:border-slate-600"
              />
              <input
                type="text"
                placeholder="Last Name *"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                className="border border-slate-300 bg-white px-3 py-2 rounded text-xs outline-none focus:border-slate-600"
              />
            </div>
            <input
              type="email"
              placeholder="Billing Email *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-slate-300 bg-white px-3 py-2 rounded text-xs outline-none focus:border-slate-600"
            />
            <input
              type="tel"
              placeholder="Phone Number *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full border border-slate-300 bg-white px-3 py-2 rounded text-xs outline-none focus:border-slate-600"
            />
            <input
              type="text"
              placeholder="Company Name (Optional)"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              className="w-full border border-slate-300 bg-white px-3 py-2 rounded text-xs outline-none focus:border-slate-600"
            />
            <div>
              <input
                type="text"
                placeholder="15-Char GSTIN (Optional, e.g. 29ABCDE1234F1Z5)"
                value={gstin}
                onChange={(e) => setGstin(e.target.value.toUpperCase())}
                maxLength={15}
                className="w-full border border-slate-300 bg-white px-3 py-2 rounded text-xs uppercase outline-none focus:border-slate-600"
              />
              {gstin.trim().length > 0 &&
                !GSTIN_REGEX.test(gstin.trim().toUpperCase()) && (
                  <p className="text-[11px] text-red-600 mt-1">
                    Must be a valid 15-character Indian GSTIN.
                  </p>
                )}
            </div>
          </div>

          {/* Saved / New Address */}
          <div className="py-3 border-y border-slate-200">
            <p className="text-slate-400 text-xs mb-2">Billing Address</p>
            {selectedAddress ? (
              <div className="flex items-start justify-between gap-2 bg-white border border-slate-200 p-2.5 rounded text-xs text-slate-700">
                <div>
                  <p className="font-medium">{selectedAddress.full_name}</p>
                  <p>
                    {selectedAddress.address_line1}
                    {selectedAddress.address_line2
                      ? `, ${selectedAddress.address_line2}`
                      : ""}
                  </p>
                  <p>
                    {selectedAddress.city}, {selectedAddress.state} -{" "}
                    {selectedAddress.pincode}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedAddress(null)}
                  aria-label="Change address"
                  className="text-slate-500 hover:text-slate-800 shrink-0"
                >
                  <SquarePenIcon size={16} />
                </button>
              </div>
            ) : (
              <div>
                {addressList.length > 0 && (
                  <select
                    className="border border-slate-300 bg-white p-2 w-full mb-2 outline-none rounded text-xs"
                    onChange={(e) => {
                      const idx = Number(e.target.value);
                      if (!Number.isNaN(idx) && addressList[idx]) {
                        setSelectedAddress(addressList[idx]);
                      }
                    }}
                    defaultValue=""
                  >
                    <option value="">Select Saved Address</option>
                    {addressList.map((address, index) => (
                      <option key={address.id} value={index}>
                        {address.full_name} — {address.address_line1},{" "}
                        {address.city} ({address.pincode})
                      </option>
                    ))}
                  </select>
                )}
                <button
                  type="button"
                  className="flex items-center gap-1 text-slate-700 font-medium text-xs hover:text-slate-900"
                  onClick={() => setShowAddressModal(true)}
                >
                  Add Address <PlusIcon size={15} />
                </button>
              </div>
            )}

            <label className="flex items-center gap-2 mt-3 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={sameAsBilling}
                onChange={(e) => setSameAsBilling(e.target.checked)}
                className="accent-slate-800"
              />
              <span>Shipping address same as billing</span>
            </label>

            {!sameAsBilling && (
              <div className="mt-2.5 space-y-2">
                <input
                  type="text"
                  placeholder="Shipping Address Line 1 *"
                  value={shippingAddr.address_line1}
                  onChange={(e) =>
                    setShippingAddr({
                      ...shippingAddr,
                      address_line1: e.target.value,
                    })
                  }
                  className="w-full border border-slate-300 bg-white px-3 py-1.5 rounded text-xs outline-none"
                />
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="City *"
                    value={shippingAddr.city}
                    onChange={(e) =>
                      setShippingAddr({ ...shippingAddr, city: e.target.value })
                    }
                    className="border border-slate-300 bg-white px-2.5 py-1.5 rounded text-xs outline-none"
                  />
                  <input
                    type="text"
                    placeholder="State *"
                    value={shippingAddr.state}
                    onChange={(e) =>
                      setShippingAddr({
                        ...shippingAddr,
                        state: e.target.value,
                      })
                    }
                    className="border border-slate-300 bg-white px-2.5 py-1.5 rounded text-xs outline-none"
                  />
                  <input
                    type="text"
                    placeholder="PIN *"
                    maxLength={6}
                    value={shippingAddr.pincode}
                    onChange={(e) =>
                      setShippingAddr({
                        ...shippingAddr,
                        pincode: e.target.value,
                      })
                    }
                    className="border border-slate-300 bg-white px-2.5 py-1.5 rounded text-xs outline-none"
                  />
                </div>
              </div>
            )}

            <label className="flex items-center gap-2 mt-2 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                checked={saveInfo}
                onChange={(e) => setSaveInfo(e.target.checked)}
                className="accent-slate-800"
              />
              <span>Save address &amp; GSTIN for future orders</span>
            </label>
          </div>

          {/* Totals & Gated Coupon */}
          <div className="pb-3 border-b border-slate-200 space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Subtotal:</span>
              <span className="font-medium text-slate-800">
                {formatPrice(cartTotal)}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-500">Shipping:</span>
              <span className="font-medium text-green-600">Free</span>
            </div>

            <FeatureGate flag="coupons">
              <div className="flex gap-2 mt-2">
                <input
                  onChange={(e) => setCouponCodeInput(e.target.value)}
                  value={couponCodeInput}
                  type="text"
                  placeholder="Coupon Code"
                  className="border border-slate-300 bg-white px-3 py-1.5 rounded w-full text-xs outline-none"
                />
                <button
                  type="button"
                  onClick={handleCouponSubmit}
                  className="bg-slate-600 text-white px-3 rounded text-xs hover:bg-slate-800 transition"
                >
                  Apply
                </button>
              </div>
            </FeatureGate>
          </div>

          <div className="flex justify-between font-semibold text-slate-800">
            <span>Total:</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-800 text-white py-3 rounded-md hover:bg-slate-900 active:scale-95 transition-all disabled:opacity-60 font-medium"
          >
            {loading ? "Processing..." : "Place Order"}
          </button>
        </form>
      )}

      {showAddressModal && (
        <AddressModal
          setShowAddressModal={setShowAddressModal}
          onAddAddress={handleAddAddress}
        />
      )}
    </div>
  );
};

export default OrderSummary;
