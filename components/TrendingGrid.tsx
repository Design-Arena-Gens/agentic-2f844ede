import type { Product } from "../data/products";

type TrendingGridProps = {
  products: Product[];
};

export function TrendingGrid({ products }: TrendingGridProps) {
  return (
    <section className="trending glass" id="trending">
      <header className="trending__header">
        <div>
          <h2 className="section-title">الأكثر مبيعاً هذا الأسبوع</h2>
          <p className="section-subtitle">
            منتجات تم اختيارها من قبل مجتمعنا بناءً على الطلبات والمراجعات.
          </p>
        </div>
        <a className="trending__link" href="#">
          عرض جميع المنتجات
        </a>
      </header>
      <div className="trending__grid">
        {products.map((product) => (
          <div key={product.id} className="trending__item">
            <span className="trending__category">{product.category}</span>
            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <div className="trending__footer">
              <span className="trending__price">{product.price} ر.س</span>
              <span className="trending__rating">
                ⭐ {product.rating.toFixed(1)} ({product.reviews}+ تقييم)
              </span>
            </div>
            <button className="trending__cta" type="button">
              شراء الآن
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
