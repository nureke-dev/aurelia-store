"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/products";

const badgeStyles: Record<NonNullable<Product["badge"]>, string> = {
  New: "bg-foreground text-white",
  Bestseller: "bg-accent text-white",
  Limited: "bg-white text-foreground ring-1 ring-border",
};

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="group relative flex flex-col">
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-square overflow-hidden rounded-2xl bg-border/40"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold ${badgeStyles[product.badge]}`}
          >
            {product.badge}
          </span>
        )}
      </Link>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/products/${product.id}`}>
            <h3 className="font-medium leading-snug transition-colors group-hover:text-accent">
              {product.name}
            </h3>
          </Link>
          <span className="shrink-0 font-medium">
            {formatPrice(product.price)}
          </span>
        </div>
        <p className="mt-1 text-sm text-muted">{product.tagline}</p>

        <div className="mt-2 flex items-center gap-1 text-sm text-muted">
          <svg
            viewBox="0 0 20 20"
            fill="currentColor"
            className="h-4 w-4 text-accent"
          >
            <path d="M10 15.27 16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
          </svg>
          <span className="font-medium text-foreground">{product.rating}</span>
          <span>({product.reviews})</span>
        </div>

        <button
          onClick={() => addItem(product.id)}
          className="mt-4 w-full rounded-full border border-foreground py-2.5 text-sm font-medium transition-colors hover:bg-foreground hover:text-background"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
}
