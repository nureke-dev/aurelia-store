"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/format";

export default function CheckoutPage() {
  const { detailedItems, subtotal, clear } = useCart();
  const [placed, setPlaced] = useState(false);
  const orderId = "AUR-" + Math.floor(100000 + Math.random() * 900000);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    clear();
    setPlaced(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (placed) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-24 text-center sm:px-8">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="h-8 w-8 text-accent"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m4.5 12.75 6 6 9-13.5"
            />
          </svg>
        </div>
        <h1 className="mt-6 font-serif text-4xl font-semibold">
          Thank you for your order!
        </h1>
        <p className="mt-3 text-muted">
          Your order{" "}
          <span className="font-medium text-foreground">{orderId}</span> is
          confirmed. A receipt has been sent to your email.
        </p>
        <p className="mt-1 text-sm text-muted">
          (This is a portfolio demo — no payment was taken.)
        </p>
        <Link
          href="/products"
          className="mt-8 rounded-full bg-foreground px-7 py-3.5 font-medium text-background transition-colors hover:bg-accent"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  if (detailedItems.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 py-32 text-center sm:px-8">
        <h1 className="font-serif text-4xl font-semibold">
          Nothing to check out
        </h1>
        <p className="mt-3 text-muted">Your cart is empty.</p>
        <Link
          href="/products"
          className="mt-8 rounded-full bg-foreground px-7 py-3.5 font-medium text-background transition-colors hover:bg-accent"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <h1 className="font-serif text-4xl font-semibold sm:text-5xl">Checkout</h1>

      <form
        onSubmit={handleSubmit}
        className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px]"
      >
        <div className="space-y-8">
          <Fieldset legend="Contact">
            <Input label="Email" type="email" placeholder="you@example.com" />
          </Fieldset>

          <Fieldset legend="Shipping address">
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="First name" placeholder="Aida" />
              <Input label="Last name" placeholder="Nurlanqyzy" />
            </div>
            <Input label="Address" placeholder="123 Abay Avenue" />
            <div className="grid gap-4 sm:grid-cols-3">
              <Input label="City" placeholder="Almaty" />
              <Input label="Postal code" placeholder="050000" />
              <Input label="Country" placeholder="Kazakhstan" />
            </div>
          </Fieldset>

          <Fieldset legend="Payment">
            <Input label="Card number" placeholder="4242 4242 4242 4242" />
            <div className="grid gap-4 sm:grid-cols-2">
              <Input label="Expiry" placeholder="12 / 28" />
              <Input label="CVC" placeholder="123" />
            </div>
            <p className="text-xs text-muted">
              🔒 Demo checkout — no real card is charged.
            </p>
          </Fieldset>
        </div>

        <aside className="h-fit rounded-3xl border border-border bg-surface p-6 lg:sticky lg:top-24">
          <h2 className="font-serif text-xl font-semibold">Order summary</h2>
          <ul className="mt-5 space-y-4">
            {detailedItems.map(({ product, quantity }) => (
              <li key={product.id} className="flex gap-3">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-border/40">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                  <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-foreground px-1 text-[11px] font-semibold text-background">
                    {quantity}
                  </span>
                </div>
                <div className="flex flex-1 items-center justify-between gap-2">
                  <span className="text-sm leading-snug">{product.name}</span>
                  <span className="text-sm font-medium">
                    {formatPrice(product.price * quantity)}
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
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
              <dd>{formatPrice(subtotal)}</dd>
            </div>
          </dl>

          <button
            type="submit"
            className="mt-6 w-full rounded-full bg-foreground py-3.5 font-medium text-background transition-colors hover:bg-accent"
          >
            Place order
          </button>
        </aside>
      </form>
    </div>
  );
}

function Fieldset({
  legend,
  children,
}: {
  legend: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="space-y-4">
      <legend className="font-serif text-xl font-semibold">{legend}</legend>
      {children}
    </fieldset>
  );
}

function Input({
  label,
  type = "text",
  placeholder,
}: {
  label: string;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium">{label}</span>
      <input
        type={type}
        placeholder={placeholder}
        required
        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-foreground"
      />
    </label>
  );
}
