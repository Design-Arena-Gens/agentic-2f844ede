import Image from "next/image";
import type { Product } from "../data/products";

type FeaturedShowcaseProps = {
  products: Product[];
};

export function FeaturedShowcase({ products }: FeaturedShowcaseProps) {
  return (
    <section className="featured" id="featured">
      <div className="featured__header">
        <span className="featured__eyebrow">مختارات فريق سما</span>
        <h2 className="section-title">
          منتجات مميزة بخصومات حصرية للأعضاء
        </h2>
        <p className="section-subtitle">
          استفد من باقات الضمان الممتد وخدمة التركيب المجاني مع المنتجات
          المختارة بعناية.
        </p>
      </div>
      <div className="featured__grid">
        {products.map((product) => (
          <article key={product.id} className="featured-card glass">
            <div className="featured-card__media">
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="(max-width: 900px) 100vw, 480px"
                style={{ objectFit: "cover" }}
              />
              <div className="featured-card__flag">خصم 15%</div>
            </div>
            <div className="featured-card__content">
              <span className="featured-card__category">{product.category}</span>
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <div className="featured-card__meta">
                <span className="featured-card__price">{product.price} ر.س</span>
                <span className="featured-card__rating">
                  ⭐ {product.rating.toFixed(1)} ({product.reviews}+ تقييم)
                </span>
              </div>
              <button className="featured-card__cta" type="button">
                أضف للسلة الآن
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
