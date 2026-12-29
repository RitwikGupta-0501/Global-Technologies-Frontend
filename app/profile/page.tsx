"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import ProfileView, { parseProfileTab } from "~/components/ProfileView";
import { useAuth } from "~/context/AuthContext";
import { DefaultService } from "@/api/services/DefaultService";
import type { SavedAddressSchema } from "@/api/models/SavedAddressSchema";
import type { OrderOutSchema } from "@/api/models/OrderOutSchema";

function ProfilePageContent() {
  const { user, isLoading: authLoading, logout, logoutAll } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = parseProfileTab(searchParams.get("tab"));
  const [addresses, setAddresses] = useState<SavedAddressSchema[]>([]);
  const [addressesLoading, setAddressesLoading] = useState(true);
  const [addressesError, setAddressesError] = useState<string | null>(null);
  const [orders, setOrders] = useState<OrderOutSchema[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [ordersError, setOrdersError] = useState<string | null>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/auth?redirect=/profile");
      return;
    }

    if (!user) return;

    let cancelled = false;

    DefaultService.orderApiGetMyAddresses()
      .then((data) => {
        if (!cancelled) {
          setAddresses(data || []);
          setAddressesError(null);
        }
      })
      .catch((err) => {
        console.error("Failed to load saved addresses:", err);
        if (!cancelled) {
          setAddressesError(
            "Unable to load saved addresses right now. Please try again later."
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setAddressesLoading(false);
        }
      });

    DefaultService.orderApiGetMyOrders()
      .then((data) => {
        if (!cancelled) {
          setOrders(data || []);
          setOrdersError(null);
        }
      })
      .catch((err) => {
        console.error("Failed to load orders:", err);
        if (!cancelled) {
          setOrdersError(
            "Unable to load your order history right now. Please try again later."
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setOrdersLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [user, authLoading, router]);

  return (
    <>
      <Navbar />
      {authLoading || !user ? (
        <main
          id="store"
          role="status"
          aria-live="polite"
          className="min-h-[65vh] flex flex-col items-center justify-center bg-white px-6 py-20 gap-3 text-slate-500"
        >
          <Loader2
            size={24}
            className="animate-spin text-green-600 motion-reduce:animate-none"
            aria-hidden="true"
          />
          <span className="text-sm font-medium">Loading your profile…</span>
        </main>
      ) : (
        <ProfileView
          user={user}
          addresses={addresses}
          orders={orders}
          initialTab={initialTab}
          addressesLoading={addressesLoading}
          addressesError={addressesError}
          ordersLoading={ordersLoading}
          ordersError={ordersError}
          onLogout={logout}
          onLogoutAll={logoutAll}
        />
      )}
      <Footer />
    </>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={null}>
      <ProfilePageContent />
    </Suspense>
  );
}
