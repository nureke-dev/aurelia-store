export type Product = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  rating: number;
  reviews: number;
  badge?: "New" | "Bestseller" | "Limited";
  colors?: string[];
};

export type Category =
  | "Audio"
  | "Wearables"
  | "Footwear"
  | "Accessories"
  | "Bags"
  | "Photography"
  | "Home";

export const categories: Category[] = [
  "Audio",
  "Wearables",
  "Footwear",
  "Accessories",
  "Bags",
  "Photography",
  "Home",
];

const img = (id: string, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const products: Product[] = [
  {
    id: "aura-over-ear",
    name: "Aura Over-Ear Headphones",
    tagline: "Studio-grade sound, all day comfort",
    description:
      "Hand-tuned 40mm drivers, adaptive noise cancellation and 40 hours of battery. Memory-foam cups wrapped in vegan leather for marathon listening sessions.",
    price: 289,
    category: "Audio",
    image: img("1505740420928-5e560c06d30e"),
    rating: 4.9,
    reviews: 412,
    badge: "Bestseller",
    colors: ["#1c1917", "#b45a3c", "#a8a29e"],
  },
  {
    id: "lumen-pods",
    name: "Lumen Wireless Earbuds",
    tagline: "Featherlight, pocket-sized, powerful",
    description:
      "Crystal-clear calls and rich bass in a 4g shell. Wireless charging case delivers 28 hours of playback. IPX5 sweat resistance for the gym and rain.",
    price: 149,
    category: "Audio",
    image: img("1583394838336-acd977736f90"),
    rating: 4.7,
    reviews: 286,
    badge: "New",
    colors: ["#f5f5f4", "#1c1917"],
  },
  {
    id: "horizon-watch",
    name: "Horizon Automatic Watch",
    tagline: "Mechanical precision, timeless lines",
    description:
      "A Swiss self-winding movement housed in brushed 316L steel. Sapphire crystal, 100m water resistance and a sunburst dial that shifts with the light.",
    price: 459,
    category: "Wearables",
    image: img("1523275335684-37898b6baf30"),
    rating: 4.8,
    reviews: 198,
    badge: "Limited",
    colors: ["#1c1917", "#78716c"],
  },
  {
    id: "pulse-smartwatch",
    name: "Pulse Smartwatch",
    tagline: "Your health, beautifully tracked",
    description:
      "AMOLED always-on display, ECG, blood-oxygen and a 7-day battery. Swap straps in seconds and track 120+ workouts straight from your wrist.",
    price: 219,
    category: "Wearables",
    image: img("1546868871-7041f2a55e12"),
    rating: 4.6,
    reviews: 531,
    colors: ["#1c1917", "#b45a3c"],
  },
  {
    id: "stride-runner",
    name: "Stride Runner Sneakers",
    tagline: "Engineered for the long road",
    description:
      "A responsive nitrogen-infused foam midsole with a breathable engineered-knit upper. Light enough to race, cushioned enough for daily miles.",
    price: 139,
    category: "Footwear",
    image: img("1542291026-7eec264c27ff"),
    rating: 4.7,
    reviews: 644,
    badge: "Bestseller",
    colors: ["#b45a3c", "#1c1917", "#f5f5f4"],
  },
  {
    id: "cloud-low",
    name: "Cloud Low-Top",
    tagline: "Minimal everyday essential",
    description:
      "Premium full-grain leather on a cushioned cork footbed. A clean silhouette that pairs with everything and softens beautifully with wear.",
    price: 119,
    category: "Footwear",
    image: img("1526170375885-4d8ecf77b99f"),
    rating: 4.5,
    reviews: 312,
    colors: ["#f5f5f4", "#a8a29e"],
  },
  {
    id: "eclipse-shades",
    name: "Eclipse Polarized Sunglasses",
    tagline: "Glare-free, gallery-worthy",
    description:
      "Italian acetate frames with polarized, UV400 lenses. Lightweight, durable and packed in a recycled hard case with a microfiber cloth.",
    price: 95,
    category: "Accessories",
    image: img("1572635196237-14b3f281503f"),
    rating: 4.6,
    reviews: 174,
    badge: "New",
    colors: ["#1c1917", "#78716c"],
  },
  {
    id: "heritage-wallet",
    name: "Heritage Leather Wallet",
    tagline: "Slim, lined, made to last",
    description:
      "Vegetable-tanned leather that develops a rich patina. RFID-blocking lining, six card slots and a low-profile build that disappears in your pocket.",
    price: 79,
    category: "Accessories",
    image: img("1611085583191-a3b181a88401"),
    rating: 4.8,
    reviews: 209,
    colors: ["#5c3a21", "#1c1917"],
  },
  {
    id: "voyager-pack",
    name: "Voyager Travel Backpack",
    tagline: "Carry-on ready, weatherproof",
    description:
      "A 28L roll-top in waxed canvas with a padded 16\" laptop sleeve. Hidden security pocket, luggage pass-through and lifetime hardware warranty.",
    price: 169,
    category: "Bags",
    image: img("1553062407-98eeb64c6a62"),
    rating: 4.9,
    reviews: 388,
    badge: "Bestseller",
    colors: ["#1c1917", "#5c3a21", "#a8a29e"],
  },
  {
    id: "field-camera",
    name: "Field Mirrorless Camera",
    tagline: "Full-frame clarity, travel size",
    description:
      "A 33MP full-frame sensor with in-body stabilization and 4K/60 video. Retro dials, a tilting touchscreen and a body milled from magnesium alloy.",
    price: 1299,
    category: "Photography",
    image: img("1516035069371-29a1b244cc32"),
    rating: 4.9,
    reviews: 142,
    badge: "Limited",
    colors: ["#1c1917"],
  },
  {
    id: "lounge-chair",
    name: "Lounge Accent Chair",
    tagline: "Mid-century comfort, modern build",
    description:
      "A sculpted walnut frame cradling boucle upholstery. Ergonomic recline, solid-wood legs and foam that keeps its shape for years.",
    price: 549,
    category: "Home",
    image: img("1567538096630-e0c55bd6374c"),
    rating: 4.7,
    reviews: 96,
    colors: ["#a8a29e", "#5c3a21"],
  },
  {
    id: "ritual-mug",
    name: "Ritual Stoneware Mug",
    tagline: "Slow mornings, well held",
    description:
      "Hand-glazed stoneware with a satin matte finish and a thumb-rest handle. Keeps coffee warmer, longer — dishwasher and microwave safe.",
    price: 34,
    category: "Home",
    image: img("1514228742587-6b1558fcca3d"),
    rating: 4.8,
    reviews: 421,
    badge: "New",
    colors: ["#f5f5f4", "#b45a3c", "#1c1917"],
  },
];

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function relatedProducts(product: Product, limit = 3): Product[] {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .concat(products.filter((p) => p.category !== product.category))
    .slice(0, limit);
}
