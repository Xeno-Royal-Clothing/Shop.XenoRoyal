import Link from "next/link";
import type { Product } from "@/lib/types";
import { money } from "@/lib/utils";
export default function ProductCard({ product }: { product: Product }) {
  return <article className="product">
    <Link href={`/products/${product.slug}`}>
      <img src={product.image_url || "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"} alt={product.name}/>
      <div className="product-info"><div className="tag">{product.category}</div><h3>{product.name}</h3>
      <div className="price">{money(product.price)}{product.compare_at_price ? <span className="old">{money(product.compare_at_price)}</span> : null}</div></div>
    </Link>
  </article>;
}
