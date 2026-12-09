import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/lib/types";
import { money } from "@/lib/utils";

export default function ProductCard({ product }: { product: Product }) {
  const onSale = product.compare_at_price && product.compare_at_price > product.price;
  return (
    <article className="product">
      <Link href={`/products/${product.slug}`}>
        <div className="product-media">
          {product.image_url ? (
            <Image src={product.image_url} alt={product.name} fill sizes="(max-width: 800px) 50vw, 25vw" />
          ) : null}
          {onSale ? <span className="badge">SALE</span> : product.is_new ? <span className="badge">NEW</span> : null}
        </div>
        <div className="product-info">
          <div className="tag">{product.category}</div>
          <h3>{product.name}</h3>
          <div className="price">
            {money(product.price)}
            {onSale ? <span className="old">{money(product.compare_at_price!)}</span> : null}
          </div>
        </div>
      </Link>
    </article>
  );
}
