"use client";

import { useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products, categories, type Category } from "@/lib/products";

type Filter = "All" | Category;
type Sort = "featured" | "price-asc" | "price-desc" | "rating";

export default function ProductsGrid({
  initialCategory,
}: {
  initialCategory?: Category;
}) {
  const [filter, setFilter] = useState<Filter>(initialCategory ?? "All");
  const [sort, setSort] = useState<Sort>("featured");

  const filtered = products.filter((p) =>
    filter === "All" ? true : p.category === filter,
  );

  const sorted = [...filtered].sort((a, b) => {
    switch (sort) {
      case "price-asc":
        return a.price - b.price;
      case "price-desc":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const chips: Filter[] = ["All", ...categories];

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
          {chips.map((chip) => (
            <button
              key={chip}
              onClick={() => setFilter(chip)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${
                filter === chip
                  ? "border-foreground bg-foreground text-background"
                  : "border-border hover:border-foreground"
              }`}
            >
              {chip}
            </button>
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as Sort)}
          className="shrink-0 rounded-full border border-border bg-surface px-4 py-2 text-sm outline-none focus:border-foreground"
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating">Top rated</option>
        </select>
      </div>

      <p className="mt-5 text-sm text-muted">
        {sorted.length} {sorted.length === 1 ? "product" : "products"}
      </p>

      <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3 xl:grid-cols-4">
        {sorted.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
