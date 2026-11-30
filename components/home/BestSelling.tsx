"use client";

import React from "react";
import Title from "../Title";
import ProductCard from "../ProductCard";
import { ProductSchema } from "@/api/models/ProductSchema";

const BestSelling = ({ products }: { products: ProductSchema[] }) => {
  const displayQuantity = 8;
  const sorted = [...products]
    .sort((a, b) => Number(b.reviews || 0) - Number(a.reviews || 0))
    .slice(0, displayQuantity);

  return (
    <div className="px-6 my-24 max-w-6xl mx-auto">
      <Title
        title="Best Selling"
        description={`Showing ${sorted.length} of ${products.length} products`}
        href="/shop"
      />
      <div className="mt-12 grid grid-cols-2 sm:flex flex-wrap gap-6 xl:gap-12">
        {sorted.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default BestSelling;
