"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { findVariant } from "@/lib/catalog";
import {
  DELIVERY_ZONES,
  MAX_LINES,
  MAX_PER_LINE,
  readStoredCart,
  resolveCart,
  writeStoredCart,
} from "@/lib/cart";
import { money, whatsappLink } from "@/lib/utils";

export type AddToCartState = { status: "idle" | "added" | "error"; message?: string };

const addSchema = z.object({
  productId: z.string().min(1).max(80),
  variantId: z.string().min(1, "Please choose a size.").max(80),
  quantity: z.coerce.number().int().min(1).max(MAX_PER_LINE),
});

export async function addToCart(_prev: AddToCartState, formData: FormData): Promise<AddToCartState> {
  const parsed = addSchema.safeParse({
    productId: formData.get("productId"),
    variantId: formData.get("variantId"),
    quantity: formData.get("quantity"),
  });
  if (!parsed.success) return { status: "error", message: parsed.error.issues[0]?.message ?? "Invalid selection." };

  const { productId, variantId, quantity } = parsed.data;
  const match = findVariant(productId, variantId);
  if (!match) return { status: "error", message: "This item is no longer available." };
  if (match.variant.stock < 1) return { status: "error", message: "This size is out of stock." };

  const cart = await readStoredCart();
  const existing = cart.find((i) => i.p === productId && i.v === variantId);
  const limit = Math.min(MAX_PER_LINE, match.variant.stock);
  if (existing) {
    existing.q = Math.min(existing.q + quantity, limit);
  } else {
    if (cart.length >= MAX_LINES) return { status: "error", message: "Your cart is full." };
    cart.push({ p: productId, v: variantId, q: Math.min(quantity, limit) });
  }
  await writeStoredCart(cart);
  revalidatePath("/", "layout");
  return { status: "added", message: `${match.product.name} added to your cart.` };
}

const updateSchema = z.object({
  productId: z.string().min(1).max(80),
  variantId: z.string().min(1).max(80),
  quantity: z.coerce.number().int().min(0).max(MAX_PER_LINE),
});

export async function updateCartLine(formData: FormData) {
  const parsed = updateSchema.safeParse({
    productId: formData.get("productId"),
    variantId: formData.get("variantId"),
    quantity: formData.get("quantity"),
  });
  if (!parsed.success) return;
  const { productId, variantId, quantity } = parsed.data;
  const cart = await readStoredCart();
  const next =
    quantity === 0
      ? cart.filter((i) => !(i.p === productId && i.v === variantId))
      : cart.map((i) => (i.p === productId && i.v === variantId ? { ...i, q: quantity } : i));
  await writeStoredCart(next);
  revalidatePath("/", "layout");
}

export type CheckoutState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors?: Record<string, string>; values: Record<string, string> }
  | {
      status: "placed";
      orderNumber: string;
      whatsappUrl: string;
      total: number;
      itemCount: number;
    };

const BD_PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;

const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name.").max(80),
  phone: z
    .string()
    .trim()
    .transform((v) => v.replace(/[\s-]/g, ""))
    .refine((v) => BD_PHONE.test(v), "Enter a valid Bangladeshi mobile number."),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email.").max(120)]),
  zone: z.enum(["faridpur", "national"], { message: "Choose a delivery area." }),
  district: z.string().trim().min(2, "Enter your district.").max(40),
  address: z.string().trim().min(8, "Enter your full delivery address.").max(240),
  notes: z.string().trim().max(300),
});

export async function placeOrder(_prev: CheckoutState, formData: FormData): Promise<CheckoutState> {
  const field = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value.slice(0, 400) : "";
  };
  const values = {
    name: field("name"),
    phone: field("phone"),
    email: field("email"),
    zone: field("zone"),
    district: field("district"),
    address: field("address"),
    notes: field("notes"),
  };
  const parsed = checkoutSchema.safeParse(values);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values };
  }

  const { lines, subtotal, itemCount } = resolveCart(await readStoredCart());
  if (lines.length === 0) return { status: "error", message: "Your cart is empty.", values };

  const order = parsed.data;
  const delivery = DELIVERY_ZONES[order.zone].fee;
  const total = subtotal + delivery;
  const orderNumber = `XR-${randomBytes(4).toString("hex").toUpperCase()}`;

  const message = [
    `Hello XENO ROYAL, I would like to place an order.`,
    ``,
    `Order: ${orderNumber}`,
    ...lines.map((l) => `- ${l.name} (${l.variantLabel}) x${l.quantity} = ${money(l.lineTotal)}`),
    ``,
    `Subtotal: ${money(subtotal)}`,
    `Delivery (${DELIVERY_ZONES[order.zone].label}): ${money(delivery)}`,
    `Total (Cash on Delivery): ${money(total)}`,
    ``,
    `Name: ${order.name}`,
    `Phone: ${order.phone}`,
    order.email ? `Email: ${order.email}` : null,
    `District: ${order.district}`,
    `Address: ${order.address}`,
    order.notes ? `Notes: ${order.notes}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return { status: "placed", orderNumber, whatsappUrl: whatsappLink(message), total, itemCount };
}

export async function clearCart() {
  await writeStoredCart([]);
  revalidatePath("/", "layout");
}
