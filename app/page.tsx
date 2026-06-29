import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products, categories } from "@/lib/products";

export default function Home() {
  const featured = products.filter((p) => p.badge === "Bestseller").slice(0, 4);
  const fresh = products.filter((p) => p.badge === "New").slice(0, 4);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:py-24">
          <div className="animate-fade-in">
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
              New season · Summer 2026
            </span>
            <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
              Considered goods for everyday life.
            </h1>
            <p className="mt-5 max-w-md text-lg leading-7 text-muted">
              A curated edit of premium audio, wearables and home essentials —
              thoughtfully designed and made to last.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="rounded-full bg-foreground px-7 py-3.5 font-medium text-background transition-colors hover:bg-accent"
              >
                Shop the collection
              </Link>
              <Link
                href="/products?category=Audio"
                className="rounded-full border border-foreground px-7 py-3.5 font-medium transition-colors hover:bg-foreground hover:text-background"
              >
                Explore audio
              </Link>
            </div>
            <div className="mt-10 flex gap-8 text-sm text-muted">
              <Stat value="12k+" label="Happy customers" />
              <Stat value="4.8★" label="Average rating" />
              <Stat value="2-year" label="Warranty" />
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-border/40 lg:aspect-square">
            <Image
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80"
              alt="Featured headphones"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-surface/90 p-4 backdrop-blur-sm">
              <p className="text-xs text-muted">Editor&apos;s pick</p>
              <p className="font-medium">Aura Over-Ear Headphones</p>
            </div>
          </div>
        </div>
      </section>

      {/* Category strip */}
      <section className="border-b border-border">
        <div className="mx-auto flex max-w-7xl gap-3 overflow-x-auto px-5 py-6 no-scrollbar sm:px-8">
          {categories.map((category) => (
            <Link
              key={category}
              href={`/products?category=${category}`}
              className="shrink-0 rounded-full border border-border px-5 py-2 text-sm transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            >
              {category}
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <Section
        eyebrow="Loved by thousands"
        title="Bestsellers"
        href="/products"
        products={featured}
      />

      {/* Promo banner */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid overflow-hidden rounded-3xl bg-foreground text-background md:grid-cols-2">
          <div className="flex flex-col justify-center gap-4 p-10 sm:p-14">
            <h2 className="font-serif text-3xl font-semibold sm:text-4xl">
              Free shipping on every order.
            </h2>
            <p className="max-w-sm text-background/70">
              Plus a 30-day no-questions return policy and a 2-year warranty on
              everything we make.
            </p>
            <Link
              href="/products"
              className="mt-2 w-fit rounded-full bg-background px-6 py-3 font-medium text-foreground transition-colors hover:bg-accent hover:text-white"
            >
              Browse everything
            </Link>
          </div>
          <div className="relative min-h-64">
            <Image
              src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80"
              alt="Voyager backpack"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* New arrivals */}
      <Section
        eyebrow="Just landed"
        title="New arrivals"
        href="/products"
        products={fresh}
      />

      <div className="h-8" />
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-serif text-2xl font-semibold text-foreground">
        {value}
      </p>
      <p>{label}</p>
    </div>
  );
}

function Section({
  eyebrow,
  title,
  href,
  products,
}: {
  eyebrow: string;
  title: string;
  href: string;
  products: typeof import("@/lib/products").products;
}) {
  return (
    <section className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-medium text-accent">{eyebrow}</p>
          <h2 className="mt-1 font-serif text-3xl font-semibold sm:text-4xl">
            {title}
          </h2>
        </div>
        <Link
          href={href}
          className="hidden text-sm font-medium text-muted underline-offset-4 transition-colors hover:text-foreground hover:underline sm:block"
        >
          View all →
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
