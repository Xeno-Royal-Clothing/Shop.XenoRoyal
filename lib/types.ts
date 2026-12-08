export type Product = {
  id: string; slug: string; name: string; description: string | null;
  price: number; compare_at_price: number | null; category: string;
  image_url: string | null; is_featured: boolean; is_active: boolean;
  product_variants?: { id: string; size: string | null; color: string | null; stock: number }[];
};
