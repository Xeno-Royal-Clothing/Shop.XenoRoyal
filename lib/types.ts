export type ProductVariant = { id: string; size: string | null; color: string | null; stock: number };

export type Product = {
  id: string; slug: string; name: string; description: string | null;
  price: number; compare_at_price: number | null; category: string;
  image_url: string | null; is_featured: boolean; is_new: boolean; is_active: boolean;
  product_variants?: ProductVariant[];
};

export type CartLine = {
  productId: string; variantId: string; slug: string; name: string;
  variantLabel: string; imageUrl: string | null; unitPrice: number;
  quantity: number; lineTotal: number; maxQuantity: number;
};
