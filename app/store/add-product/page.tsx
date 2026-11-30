"use client";

import React, { useState } from "react";
import { toast } from "sonner";

export default function StoreAddProductPage() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Software");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.info("Vendor product creation endpoint is not connected yet.");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="text-slate-500 mb-20 max-w-lg space-y-4 text-sm"
    >
      <h1 className="text-2xl">
        Add New <span className="text-slate-800 font-medium">Products</span>
      </h1>
      <div>
        <label className="block mb-1 font-medium text-slate-700">Name</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Product name"
          className="w-full p-2.5 border border-slate-200 rounded outline-none"
        />
      </div>
      <div>
        <label className="block mb-1 font-medium text-slate-700">
          Description
        </label>
        <textarea
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          placeholder="Product description"
          className="w-full p-2.5 border border-slate-200 rounded outline-none resize-none"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block mb-1 font-medium text-slate-700">
            Price (₹)
          </label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
            placeholder="0"
            className="w-full p-2.5 border border-slate-200 rounded outline-none"
          />
        </div>
        <div>
          <label className="block mb-1 font-medium text-slate-700">
            Category
          </label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full p-2.5 border border-slate-200 rounded outline-none"
          >
            <option value="Software">Software</option>
            <option value="Hardware">Hardware</option>
          </select>
        </div>
      </div>
      <button
        type="submit"
        className="bg-slate-800 text-white px-6 py-2.5 rounded hover:bg-slate-900 transition"
      >
        Add Product
      </button>
    </form>
  );
}
