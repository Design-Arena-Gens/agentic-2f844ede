import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { FeatureHighlight } from "../components/FeatureHighlight";
import { FeaturedShowcase } from "../components/FeaturedShowcase";
import { TrendingGrid } from "../components/TrendingGrid";
import { Testimonials } from "../components/Testimonials";
import { Newsletter } from "../components/Newsletter";
import { Footer } from "../components/Footer";
import { ProductCard } from "../components/ProductCard";
import { CategoryPills } from "../components/CategoryPills";
import { products } from "../data/products";

const categories = ["الجميع", "إلكترونيات", "أزياء", "منزل", "جمال"];

export default function Home() {
  const featured = products.filter((item) => item.featured);
  const trending = products
    .filter((item) => item.rating > 4.6)
    .slice(0, 3);
  const newArrivals = products.filter((item) => item.newArrival);

  return (
    <>
      <Header />
      <main className="main">
        <div className="container">
          <Hero />
          <FeatureHighlight />
          <FeaturedShowcase products={featured} />
          <section className="new-arrivals glass" id="new">
            <header className="new-arrivals__header">
              <div>
                <h2 className="section-title">وصلت حديثاً</h2>
                <p className="section-subtitle">
                  اكتشف الإصدارات الجديدة قبل الجميع واستمتع بعروض الإطلاق.
                </p>
              </div>
              <CategoryPills categories={categories} activeCategory="الجميع" />
            </header>
            <div className="new-arrivals__grid">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
          <TrendingGrid products={trending} />
          <Testimonials />
          <Newsletter />
        </div>
      </main>
      <Footer />
    </>
  );
}
