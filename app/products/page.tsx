import ProductsGrid from "@/components/ProductsGrid";
import { categories, type Category } from "@/lib/products";

export const metadata = {
  title: "Shop all — Aurelia",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const initialCategory =
    category && categories.includes(category as Category)
      ? (category as Category)
      : undefined;

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
      <header className="mb-8">
        <p className="text-sm font-medium text-accent">The collection</p>
        <h1 className="mt-1 font-serif text-4xl font-semibold sm:text-5xl">
          Shop all
        </h1>
        <p className="mt-3 max-w-lg text-muted">
          Every piece is chosen for how it&apos;s made and how it lasts. Filter
          by category or sort to find your next favorite.
        </p>
      </header>

      <ProductsGrid initialCategory={initialCategory} />
    </div>
  );
}
