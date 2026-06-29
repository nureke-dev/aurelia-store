"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { detailedItems, subtotal, updateQuantity, removeItem, count } =
    useCart();

  const shipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + shipping;

  if (detailedItems.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-5 py-32 text-center sm:px-8">
        <h1 className="font-serif text-4xl font-semibold">Your cart is empty</h1>
        <p className="mt-3 text-muted">
          Once you add something, it&apos;ll show up here.
        </p>
        <Link
          href="/products"
          className="mt-8 rounded-full bg-foreground px-7 py-3.5 font-medium text-background transition-colors hover:bg-accent"
        >
          Start shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <h1 className="font-serif text-4xl font-semibold sm:text-5xl">
        Shopping cart
      </h1>
      <p className="mt-2 text-muted">
        {count} {count === 1 ? "item" : "items"}
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-border border-y border-border">
          {detailedItems.map(({ product, quantity }) => (
            <li key={product.id} className="flex gap-5 py-6">
              <Link
                href={`/products/${product.id}`}
                className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-border/40"
              >
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex justify-between gap-3">
                  <div>
                    <Link
                      href={`/products/${product.id}`}
                      className="font-medium hover:text-accent"
                    >
                      {product.name}
                    </Link>
                    <p className="mt-0.5 text-sm text-muted">
                      {product.category}
                    </p>
                  </div>
                  <span className="font-medium">
                    {formatPrice(product.price * quantity)}
                  </span>
                </div>

                <div className="mt-auto flex items-center justify-between pt-4">
                  <div className="flex items-center rounded-full border border-border">
                    <button
                      onClick={() => updateQuantity(product.id, quantity - 1)}
                      aria-label="Decrease quantity"
                      className="px-4 py-2 text-muted transition-colors hover:text-foreground"
                    >
                      −
                    </button>
                    <span className="w-8 text-center text-sm">{quantity}</span>
                    <button
                      onClick={() => updateQuantity(product.id, quantity + 1)}
                      aria-label="Increase quantity"
                      className="px-4 py-2 text-muted transition-colors hover:text-foreground"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(product.id)}
                    className="text-sm text-muted underline-offset-2 transition-colors hover:text-accent hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="h-fit rounded-3xl border border-border bg-surface p-6 lg:sticky lg:top-24">
          <h2 className="font-serif text-xl font-semibold">Order summary</h2>
          <dl className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd className="text-accent">Free</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-3 text-base font-semibold">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
          <Link
            href="/checkout"
            className="mt-6 block rounded-full bg-foreground py-3.5 text-center font-medium text-background transition-colors hover:bg-accent"
          >
            Proceed to checkout
          </Link>
          <Link
            href="/products"
            className="mt-3 block text-center text-sm text-muted transition-colors hover:text-foreground"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
