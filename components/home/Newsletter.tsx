"use client";

import React, { useState } from "react";
import Title from "../Title";
import { FeatureGate } from "~/context/FeatureGateContext";
import { toast } from "sonner";

const NewsletterContent = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success("Subscribed to Global-Tech updates!");
    setEmail("");
  };

  return (
    <div className="flex flex-col items-center mx-4 my-28">
      <Title
        title="Join Newsletter"
        description="Subscribe to get exclusive B2B volume offers, new hardware launches, and licensing updates delivered straight to your inbox."
        visibleButton={false}
      />
      <form
        onSubmit={handleSubmit}
        className="flex bg-slate-100 text-sm p-1 rounded-full w-full max-w-xl my-10 border-2 border-white ring ring-slate-200"
      >
        <input
          className="flex-1 pl-5 outline-none bg-transparent"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your work email address"
        />
        <button
          type="submit"
          className="font-medium bg-green-500 hover:bg-green-600 text-white px-7 py-3 rounded-full hover:scale-103 active:scale-95 transition"
        >
          Get Updates
        </button>
      </form>
    </div>
  );
};

const Newsletter = () => (
  <FeatureGate flag="newsletter">
    <NewsletterContent />
  </FeatureGate>
);

export default Newsletter;
