"use client";

import { StarIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { ProductSchema } from "@/api/models/ProductSchema";
import { getImageUrl } from "@/lib/utils";

const ProductCard = ({ product }: { product: ProductSchema }) => {
  const rating = Math.round(Number(product.rating || 0));
  const hasReviews = Number(product.reviews || 0) > 0;
  const imageUrl = getImageUrl(product.images?.[0]);

  const formattedPrice =
    product.price_type === "quote"
      ? "Request Quote"
      : product.price != null
        ? `₹${Number(product.price).toLocaleString("en-IN")}`
        : "₹0";

  return (
    <Link
      href={`/product/${product.id}-${product.slug}`}
      className="group block w-full"
    >
      <div className="bg-slate-100/80 border border-slate-200/70 h-52 sm:h-60 w-full rounded-xl flex items-center justify-center overflow-hidden p-4 group-hover:border-slate-300 transition-colors">
        <Image
          width={500}
          height={500}
          className="max-h-36 sm:max-h-44 w-auto object-contain group-hover:scale-105 transition duration-300"
          src={imageUrl}
          alt={product.name}
          unoptimized={imageUrl.startsWith("http")}
        />
      </div>
      <div className="flex justify-between items-start gap-3 text-sm text-slate-800 pt-3 w-full">
        <div className="min-w-0">
          <p className="font-medium truncate">{product.name}</p>
          {hasReviews ? (
            <div className="flex items-center gap-0.5 mt-0.5">
              {Array(5)
                .fill("")
                .map((_, index) => (
                  <StarIcon
                    key={index}
                    size={14}
                    className="text-transparent"
                    fill={rating >= index + 1 ? "#00C950" : "#D1D5DB"}
                  />
                ))}
              <span className="text-xs text-slate-400 ml-1">
                ({product.reviews})
              </span>
            </div>
          ) : (
            <p className="text-xs text-slate-400 mt-0.5 capitalize">
              {product.category}
            </p>
          )}
        </div>
        <p
          className={
            product.price_type === "quote"
              ? "text-xs font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full shrink-0"
              : "font-semibold text-slate-800 shrink-0"
          }
        >
          {formattedPrice}
        </p>
      </div>
    </Link>
  );
};

export default ProductCard;
