"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import type { Product } from "@/lib/products";

export default function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <div className="flex items-center rounded-full border border-border">
        <button
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          aria-label="Decrease quantity"
          className="px-4 py-3 text-muted transition-colors hover:text-foreground"
        >
          −
        </button>
        <span className="w-8 text-center font-medium">{quantity}</span>
        <button
          onClick={() => setQuantity((q) => q + 1)}
          aria-label="Increase quantity"
          className="px-4 py-3 text-muted transition-colors hover:text-foreground"
        >
          +
        </button>
      </div>

      <button
        onClick={() => addItem(product.id, quantity)}
        className="flex-1 rounded-full bg-foreground py-3.5 text-center font-medium text-background transition-colors hover:bg-accent"
      >
        Add to cart — {quantity > 1 ? `${quantity} items` : "1 item"}
      </button>
    </div>
  );
}
