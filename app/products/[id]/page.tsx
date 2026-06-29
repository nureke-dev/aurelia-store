import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import ProductCard from "@/components/ProductCard";
import { formatPrice } from "@/lib/format";
import { getProduct, products, relatedProducts } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  return {
    title: product ? `${product.name} — Aurelia` : "Not found — Aurelia",
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const related = relatedProducts(product);

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8">
      <nav className="text-sm text-muted">
        <Link href="/" className="hover:text-foreground">
          Home
        </Link>
        <span className="px-2">/</span>
        <Link href="/products" className="hover:text-foreground">
          Shop
        </Link>
        <span className="px-2">/</span>
        <span className="text-foreground">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-3xl bg-border/40">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-white">
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-col">
          <p className="text-sm font-medium text-accent">{product.category}</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold leading-tight">
            {product.name}
          </h1>
          <p className="mt-2 text-lg text-muted">{product.tagline}</p>

          <div className="mt-4 flex items-center gap-3">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg
                  key={i}
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  className={`h-4 w-4 ${
                    i < Math.round(product.rating)
                      ? "text-accent"
                      : "text-border"
                  }`}
                >
                  <path d="M10 15.27 16.18 19l-1.64-7.03L20 7.24l-7.19-.61L10 0 7.19 6.63 0 7.24l5.46 4.73L3.82 19z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-muted">
              {product.rating} · {product.reviews} reviews
            </span>
          </div>

          <p className="mt-6 text-3xl font-semibold">
            {formatPrice(product.price)}
          </p>

          <p className="mt-6 leading-7 text-muted">{product.description}</p>

          {product.colors && (
            <div className="mt-6">
              <p className="text-sm font-medium">Colors</p>
              <div className="mt-2 flex gap-2">
                {product.colors.map((color) => (
                  <span
                    key={color}
                    className="h-8 w-8 rounded-full border border-border ring-2 ring-transparent"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="mt-8">
            <AddToCartButton product={product} />
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-border pt-6 text-sm text-muted sm:grid-cols-3">
            <Perk label="Free 2-day shipping" />
            <Perk label="30-day returns" />
            <Perk label="2-year warranty" />
          </ul>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
          You might also like
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}

function Perk({ label }: { label: string }) {
  return (
    <li className="flex items-center gap-2">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        className="h-4 w-4 text-accent"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="m4.5 12.75 6 6 9-13.5"
        />
      </svg>
      {label}
    </li>
  );
}
