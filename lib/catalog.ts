import type { Product } from "@/lib/types";

const SIZES = ["S", "M", "L", "XL"] as const;

function sizedVariants(slug: string, stock: Partial<Record<(typeof SIZES)[number], number>> = {}) {
  return SIZES.map((size) => ({ id: `${slug}-${size.toLowerCase()}`, size, color: null, stock: stock[size] ?? 10 }));
}

export const CATEGORIES = ["T-Shirts", "Shirts", "Hoodies", "Pants", "Accessories"] as const;

export const PRODUCTS: Product[] = [
  {
    id: "essential-black-tee",
    slug: "essential-black-tee",
    name: "Essential Black Tee",
    description:
      "A refined everyday essential in heavyweight combed cotton. Relaxed silhouette, dropped shoulder and a clean ribbed neckline that holds its shape wash after wash.",
    price: 890,
    compare_at_price: 1090,
    category: "T-Shirts",
    image_url: "/products/essential-black-tee.png",
    is_featured: true,
    is_new: false,
    is_active: true,
    product_variants: sizedVariants("essential-black-tee"),
  },
  {
    id: "royal-white-tee",
    slug: "royal-white-tee",
    name: "Royal White Tee",
    description:
      "Clean lines and a premium everyday feel. Breathable soft-touch cotton in a warm off-white, cut for a modern regular fit.",
    price: 990,
    compare_at_price: null,
    category: "T-Shirts",
    image_url: "/products/royal-white-tee.png",
    is_featured: true,
    is_new: true,
    is_active: true,
    product_variants: sizedVariants("royal-white-tee", { XL: 4 }),
  },
  {
    id: "midnight-hoodie",
    slug: "midnight-hoodie",
    name: "Midnight Hoodie",
    description:
      "An oversized heavyweight fleece hoodie for cooler days. Brushed interior, double-layer hood and a kangaroo pocket with reinforced seams.",
    price: 1890,
    compare_at_price: 2190,
    category: "Hoodies",
    image_url: "/products/midnight-hoodie.png",
    is_featured: true,
    is_new: true,
    is_active: true,
    product_variants: sizedVariants("midnight-hoodie", { S: 0 }),
  },
  {
    id: "noir-overshirt",
    slug: "noir-overshirt",
    name: "Noir Overshirt",
    description:
      "A textured cotton overshirt that layers over a tee or stands on its own. Matte black buttons, two chest pockets and a structured collar.",
    price: 2290,
    compare_at_price: null,
    category: "Shirts",
    image_url: "/products/noir-overshirt.png",
    is_featured: true,
    is_new: true,
    is_active: true,
    product_variants: sizedVariants("noir-overshirt"),
  },
  {
    id: "urban-cargo",
    slug: "urban-cargo",
    name: "Urban Cargo Pants",
    description:
      "Utility-inspired tailoring for daily wear. Durable twill, tapered leg, adjustable hem and six functional pockets.",
    price: 1690,
    compare_at_price: null,
    category: "Pants",
    image_url: "/products/urban-cargo.png",
    is_featured: false,
    is_new: false,
    is_active: true,
    product_variants: sizedVariants("urban-cargo"),
  },
  {
    id: "crest-cap",
    slug: "crest-cap",
    name: "Crest Cap",
    description:
      "A minimal six-panel cap with a subtle embroidered crown. Adjustable strap, pre-curved brim and a structured front.",
    price: 690,
    compare_at_price: 850,
    category: "Accessories",
    image_url: "/products/crest-cap.png",
    is_featured: false,
    is_new: false,
    is_active: true,
    product_variants: [{ id: "crest-cap-one", size: "One size", color: null, stock: 25 }],
  },
];

const BY_ID = new Map(PRODUCTS.map((p) => [p.id, p]));
const BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]));

export function getProducts({ category, q }: { category?: string; q?: string } = {}) {
  const needle = q?.trim().toLowerCase().slice(0, 60);
  return PRODUCTS.filter((p) => {
    if (!p.is_active) return false;
    if (category === "New Arrivals" && !p.is_new) return false;
    if (category && category !== "New Arrivals" && p.category !== category) return false;
    if (needle && !`${p.name} ${p.category}`.toLowerCase().includes(needle)) return false;
    return true;
  });
}

export function getFeaturedProducts() {
  return PRODUCTS.filter((p) => p.is_active && p.is_featured).slice(0, 4);
}

export function getProductBySlug(slug: string) {
  const product = BY_SLUG.get(slug);
  return product?.is_active ? product : undefined;
}

export function findVariant(productId: string, variantId: string) {
  const product = BY_ID.get(productId);
  if (!product?.is_active) return undefined;
  const variant = product.product_variants?.find((v) => v.id === variantId);
  return variant ? { product, variant } : undefined;
}
