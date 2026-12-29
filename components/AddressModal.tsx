"use client";

import React, { useState } from "react";
import { XIcon } from "lucide-react";
import { toast } from "sonner";

export interface LocalAddress {
  id: number;
  type: string;
  full_name: string;
  address_line1: string;
  address_line2: string;
  city: string;
  state: string;
  pincode: string;
  is_default: boolean;
}

interface AddressModalProps {
  setShowAddressModal: (show: boolean) => void;
  onAddAddress: (addr: LocalAddress) => void;
}

const AddressModal = ({
  setShowAddressModal,
  onAddAddress,
}: AddressModalProps) => {
  const [address, setAddress] = useState({
    full_name: "",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    pincode: "",
  });

  const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(address.pincode.trim())) {
      toast.error("Please enter a valid 6-digit Indian PIN code.");
      return;
    }
    onAddAddress({
      id: Date.now(),
      type: "billing",
      full_name: address.full_name.trim(),
      address_line1: address.address_line1.trim(),
      address_line2: address.address_line2.trim(),
      city: address.city.trim(),
      state: address.state.trim(),
      pincode: address.pincode.trim(),
      is_default: false,
    });
    toast.success("Address added");
    setShowAddressModal(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm h-screen flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-address-title"
    >
      <form
        onSubmit={handleSubmit}
        className="relative bg-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-200 flex flex-col gap-4 text-slate-700 w-full max-w-md"
      >
        <button
          type="button"
          onClick={() => setShowAddressModal(false)}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700"
        >
          <XIcon size={22} />
        </button>

        <h2 id="add-address-title" className="text-2xl text-slate-800">
          Add New <span className="font-semibold">Address</span>
        </h2>

        <input
          name="full_name"
          onChange={handleAddressChange}
          value={address.full_name}
          className="p-2.5 px-4 outline-none border border-slate-200 rounded-lg w-full text-sm focus:border-slate-500"
          type="text"
          placeholder="Recipient / Company Name"
          required
        />
        <input
          name="address_line1"
          onChange={handleAddressChange}
          value={address.address_line1}
          className="p-2.5 px-4 outline-none border border-slate-200 rounded-lg w-full text-sm focus:border-slate-500"
          type="text"
          placeholder="Address Line 1 (Building, Street)"
          required
        />
        <input
          name="address_line2"
          onChange={handleAddressChange}
          value={address.address_line2}
          className="p-2.5 px-4 outline-none border border-slate-200 rounded-lg w-full text-sm focus:border-slate-500"
          type="text"
          placeholder="Address Line 2 (Area, Landmark - optional)"
        />
        <div className="flex gap-3">
          <input
            name="city"
            onChange={handleAddressChange}
            value={address.city}
            className="p-2.5 px-4 outline-none border border-slate-200 rounded-lg w-full text-sm focus:border-slate-500"
            type="text"
            placeholder="City"
            required
          />
          <input
            name="state"
            onChange={handleAddressChange}
            value={address.state}
            className="p-2.5 px-4 outline-none border border-slate-200 rounded-lg w-full text-sm focus:border-slate-500"
            type="text"
            placeholder="State"
            required
          />
        </div>
        <input
          name="pincode"
          onChange={handleAddressChange}
          value={address.pincode}
          maxLength={6}
          className="p-2.5 px-4 outline-none border border-slate-200 rounded-lg w-full text-sm focus:border-slate-500"
          type="text"
          inputMode="numeric"
          placeholder="6-digit PIN Code"
          required
        />
        <button
          type="submit"
          className="bg-slate-800 text-white text-sm font-medium py-3 rounded-lg hover:bg-slate-900 active:scale-95 transition-all mt-1"
        >
          SAVE ADDRESS
        </button>
      </form>
    </div>
  );
};

export default AddressModal;
