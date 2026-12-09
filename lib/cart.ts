import { cookies } from "next/headers";
import { z } from "zod";
import { findVariant } from "@/lib/catalog";
import type { CartLine } from "@/lib/types";

export const CART_COOKIE = "xr_cart";
export const MAX_PER_LINE = 10;
export const MAX_LINES = 15;
export const MAX_TOTAL_ITEMS = 30;

const storedCartSchema = z
  .array(
    z.object({
      p: z.string().min(1).max(80),
      v: z.string().min(1).max(80),
      q: z.number().int().min(1).max(MAX_PER_LINE),
    }),
  )
  .max(MAX_LINES);

export type StoredCart = z.infer<typeof storedCartSchema>;

export async function readStoredCart(): Promise<StoredCart> {
  const raw = (await cookies()).get(CART_COOKIE)?.value;
  if (!raw) return [];
  try {
    const parsed = storedCartSchema.safeParse(JSON.parse(raw));
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

export async function writeStoredCart(cart: StoredCart) {
  const store = await cookies();
  if (cart.length === 0) {
    store.delete(CART_COOKIE);
    return;
  }
  store.set(CART_COOKIE, JSON.stringify(cart), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export function resolveCart(cart: StoredCart) {
  const lines: CartLine[] = [];
  let remaining = MAX_TOTAL_ITEMS;
  for (const item of cart) {
    const match = findVariant(item.p, item.v);
    if (!match || match.variant.stock < 1 || remaining < 1) continue;
    const maxQuantity = Math.min(MAX_PER_LINE, match.variant.stock);
    const quantity = Math.min(item.q, maxQuantity, remaining);
    remaining -= quantity;
    lines.push({
      productId: match.product.id,
      variantId: match.variant.id,
      slug: match.product.slug,
      name: match.product.name,
      variantLabel: match.variant.size || match.variant.color || "Standard",
      imageUrl: match.product.image_url,
      unitPrice: match.product.price,
      quantity,
      lineTotal: match.product.price * quantity,
      maxQuantity,
    });
  }
  const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0);
  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);
  return { lines, subtotal, itemCount };
}

export async function getCart() {
  return resolveCart(await readStoredCart());
}

export const DELIVERY_ZONES = {
  faridpur: { label: "Inside Faridpur", fee: 70 },
  national: { label: "Rest of Bangladesh", fee: 150 },
} as const;

export type DeliveryZone = keyof typeof DELIVERY_ZONES;
