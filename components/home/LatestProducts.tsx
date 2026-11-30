"use client";

import React from "react";
import Title from "../Title";
import ProductCard from "../ProductCard";
import { ProductSchema } from "@/api/models/ProductSchema";

const LatestProducts = ({ products }: { products: ProductSchema[] }) => {
  const displayQuantity = 4;
  const items = products.slice(0, displayQuantity);

  return (
    <div className="px-6 my-24 max-w-6xl mx-auto">
      <Title
        title="Latest Products"
        description={`Showing ${items.length} of ${products.length} products`}
        href="/shop"
      />
      <div className="mt-12 grid grid-cols-2 sm:flex flex-wrap gap-6 justify-between">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default LatestProducts;
