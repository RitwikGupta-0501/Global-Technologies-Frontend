"use client";

import React, { useState } from "react";
import { toast } from "sonner";
import Navbar from "~/components/Navbar";
import Footer from "~/components/Footer";
import FeatureDisabledFallback from "~/components/FeatureDisabledFallback";
import { FeatureGate } from "~/context/FeatureGateContext";

function CreateStoreContent() {
  const [storeInfo, setStoreInfo] = useState({
    name: "",
    username: "",
    description: "",
    email: "",
    contact: "",
    address: "",
  });

  const onChangeHandler = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setStoreInfo({ ...storeInfo, [e.target.name]: e.target.value });
  };

  const onSubmitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    toast.info("Multi-vendor store onboarding API is not connected yet.");
  };

  return (
    <div className="mx-6 min-h-[70vh] my-12">
      <form
        onSubmit={onSubmitHandler}
        className="max-w-7xl mx-auto flex flex-col items-start gap-3 text-slate-500 text-sm"
      >
        <div>
          <h1 className="text-3xl text-slate-700">
            Add Your <span className="text-slate-900 font-medium">Store</span>
          </h1>
          <p className="max-w-lg mt-1">
            Submit your seller store details for admin verification and
            multi-vendor marketplace activation.
          </p>
        </div>

        <label className="mt-4 font-medium text-slate-700">Username</label>
        <input
          name="username"
          onChange={onChangeHandler}
          value={storeInfo.username}
          type="text"
          required
          placeholder="Enter your store username"
          className="border border-slate-300 outline-slate-400 w-full max-w-lg p-2.5 rounded"
        />

        <label className="font-medium text-slate-700">Store Name</label>
        <input
          name="name"
          onChange={onChangeHandler}
          value={storeInfo.name}
          type="text"
          required
          placeholder="Enter your store name"
          className="border border-slate-300 outline-slate-400 w-full max-w-lg p-2.5 rounded"
        />

        <label className="font-medium text-slate-700">Description</label>
        <textarea
          name="description"
          onChange={onChangeHandler}
          value={storeInfo.description}
          rows={4}
          required
          placeholder="Enter your store description"
          className="border border-slate-300 outline-slate-400 w-full max-w-lg p-2.5 rounded resize-none"
        />

        <label className="font-medium text-slate-700">Email</label>
        <input
          name="email"
          onChange={onChangeHandler}
          value={storeInfo.email}
          type="email"
          required
          placeholder="Enter your store email"
          className="border border-slate-300 outline-slate-400 w-full max-w-lg p-2.5 rounded"
        />

        <label className="font-medium text-slate-700">Contact Number</label>
        <input
          name="contact"
          onChange={onChangeHandler}
          value={storeInfo.contact}
          type="text"
          required
          placeholder="Enter your store contact number"
          className="border border-slate-300 outline-slate-400 w-full max-w-lg p-2.5 rounded"
        />

        <label className="font-medium text-slate-700">Address</label>
        <textarea
          name="address"
          onChange={onChangeHandler}
          value={storeInfo.address}
          rows={3}
          required
          placeholder="Enter your store address"
          className="border border-slate-300 outline-slate-400 w-full max-w-lg p-2.5 rounded resize-none"
        />

        <button
          type="submit"
          className="bg-slate-800 text-white px-12 py-2.5 rounded mt-4 mb-16 active:scale-95 hover:bg-slate-900 transition"
        >
          Submit
        </button>
      </form>
    </div>
  );
}

export default function CreateStorePage() {
  return (
    <>
      <Navbar />
      <main id="store" className="bg-white">
        <FeatureGate
          flag="multi_vendor"
          fallback={
            <FeatureDisabledFallback
              title="Multi-Vendor Onboarding Disabled"
              description="Seller store registration is currently disabled by the administrator."
            />
          }
        >
          <CreateStoreContent />
        </FeatureGate>
      </main>
      <Footer />
    </>
  );
}
