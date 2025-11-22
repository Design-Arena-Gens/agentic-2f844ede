import Image from "next/image";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card glass">
      <div className="product-card__badge-row">
        {product.newArrival && <span className="product-card__badge">جديد</span>}
        {product.featured && (
          <span className="product-card__badge product-card__badge--accent">
            مميز
          </span>
        )}
      </div>
      <div className="product-card__image">
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 768px) 100vw, 320px"
          style={{ objectFit: "cover" }}
        />
      </div>
      <div className="product-card__content">
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <div className="product-card__meta">
          <span className="product-card__price">{product.price} ر.س</span>
          <span className="product-card__rating">
            ⭐ {product.rating.toFixed(1)} ({product.reviews}+)
          </span>
        </div>
        <ul className="product-card__tags">
          {product.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <button className="product-card__cta" type="button">
          أضف إلى السلة
        </button>
      </div>
    </article>
  );
}
