"use client";

import React, { useState } from "react";
import { Star, XIcon } from "lucide-react";
import { toast } from "sonner";
import { FeatureGate } from "~/context/FeatureGateContext";

export interface RatingModalTarget {
  orderId: number;
  productId: number;
  productName: string;
}

interface RatingModalProps {
  ratingModal: RatingModalTarget | null;
  setRatingModal: (val: RatingModalTarget | null) => void;
}

const RatingModal = ({ ratingModal, setRatingModal }: RatingModalProps) => {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");

  if (!ratingModal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating < 1 || rating > 5) {
      toast.error("Please select a star rating.");
      return;
    }
    if (review.trim().length < 5) {
      toast.error("Please write a short review (at least 5 characters).");
      return;
    }
    toast.info("Product rating submission endpoint is not enabled yet.");
    setRatingModal(null);
  };

  return (
    <FeatureGate flag="product_reviews">
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-xs p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="rate-product-title"
      >
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-xl shadow-xl border border-slate-200 w-full max-w-sm relative"
        >
          <button
            type="button"
            onClick={() => setRatingModal(null)}
            aria-label="Close rating modal"
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
          >
            <XIcon size={20} />
          </button>
          <h2
            id="rate-product-title"
            className="text-xl font-medium text-slate-700 mb-1"
          >
            Rate Product
          </h2>
          <p className="text-xs text-slate-500 mb-4 truncate">
            {ratingModal.productName}
          </p>
          <div className="flex items-center justify-center gap-1 mb-4">
            {Array.from({ length: 5 }, (_, i) => (
              <button
                type="button"
                key={i}
                onClick={() => setRating(i + 1)}
                aria-label={`Rate ${i + 1} stars`}
              >
                <Star
                  className={`size-8 cursor-pointer ${
                    rating > i
                      ? "text-green-500 fill-current"
                      : "text-gray-300"
                  }`}
                />
              </button>
            ))}
          </div>
          <textarea
            className="w-full p-2.5 border border-gray-300 rounded-md mb-4 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
            placeholder="Write your review..."
            rows={4}
            value={review}
            onChange={(e) => setReview(e.target.value)}
          />
          <button
            type="submit"
            className="w-full bg-green-500 text-white py-2.5 rounded-md hover:bg-green-600 transition text-sm font-medium"
          >
            Submit Rating
          </button>
        </form>
      </div>
    </FeatureGate>
  );
};

export default RatingModal;
