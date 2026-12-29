"use client";

import React, { useState } from "react";
import { ArrowRight, Mail } from "lucide-react";
import { toast } from "sonner";

const TOPICS = [
  "Software Licensing",
  "Fleet Dashcams",
  "GST & Invoicing",
  "OEM Partnership",
  "Order Support",
  "General",
];

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${topic}] Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      [
        `Name: ${name.trim()}`,
        `Email: ${email.trim()}`,
        phone.trim() ? `Phone: ${phone.trim()}` : null,
        `Topic: ${topic}`,
        "",
        message.trim(),
      ]
        .filter((line): line is string => line !== null)
        .join("\n")
    );

    window.location.href = `mailto:sales@global-tech.in?subject=${subject}&body=${body}`;
    toast.success("Opened email draft to sales@global-tech.in.");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
    >
      <div>
        <h2 className="text-xl font-semibold text-slate-900">
          Send us a message
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Choose a topic below and we&apos;ll pre-fill an email draft straight
          to our sales desk.
        </p>
      </div>

      {/* Topic pill selector */}
      <div className="space-y-2">
        <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
          Topic
        </span>
        <div className="flex flex-wrap gap-2">
          {TOPICS.map((item) => {
            const active = topic === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setTopic(item)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-all ${
                  active
                    ? "bg-slate-900 text-white border-slate-900"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-white"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400 transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
          >
            Work Email <span className="text-red-500">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            placeholder="name@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400 transition-colors"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-phone"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
        >
          Phone{" "}
          <span className="font-normal normal-case text-slate-400">
            (optional)
          </span>
        </label>
        <input
          id="contact-phone"
          type="tel"
          placeholder="+91 98765 43210"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400 transition-colors"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold uppercase tracking-wider text-slate-500"
        >
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          required
          rows={4}
          placeholder="How can our team help?"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:outline-none focus:bg-white focus:border-slate-400 transition-colors resize-y"
        />
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          className="group inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 hover:scale-103 active:scale-95 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
        >
          <Mail size={15} aria-hidden="true" />
          <span>Compose Email to Sales</span>
          <ArrowRight
            size={15}
            className="group-hover:translate-x-0.5 transition-transform"
            aria-hidden="true"
          />
        </button>
        <p className="text-xs text-slate-500">
          Addressed to{" "}
          <span className="font-medium text-slate-700">
            sales@global-tech.in
          </span>
        </p>
      </div>
    </form>
  );
}
