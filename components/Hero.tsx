export function Hero() {
  return (
    <section className="hero glass">
      <div className="hero__content">
        <span className="hero__eyebrow">متجر سما</span>
        <h1>
          اكتشف <span className="gradient-text">تجربة التسوق المتكاملة</span>{" "}
          مع مختارات عالمية مخصصة لك.
        </h1>
        <p>
          تشكيلة حصرية من الإلكترونيات، الأزياء، والجمال بلمسة عربية عصرية. كل
          منتج يأتي مع ضمان جودة، شحن سريع، وخدمة عملاء تبقى معك بعد الشراء.
        </p>
        <div className="hero__actions">
          <a className="button-primary" href="#featured">
            تصفح المنتجات المختارة
          </a>
          <a className="hero__secondary" href="#trending">
            شاهد الأكثر مبيعاً
          </a>
        </div>
        <div className="hero__stats">
          <div>
            <strong>+58 ألف</strong>
            <span>طلبات تم تسليمها بنجاح</span>
          </div>
          <div>
            <strong>4.9/5</strong>
            <span>تقييم العملاء في منصة وثوق</span>
          </div>
          <div>
            <strong>+120</strong>
            <span>علامة تجارية عالمية</span>
          </div>
        </div>
      </div>
      <div className="hero__visual">
        <div className="hero__card hero__card--primary">
          <span>OrbitFit Horizon</span>
          <strong>990 ر.س</strong>
          <p>ساعة ذكية بإشعارات فورية ومراقبة صحية متقدمة.</p>
        </div>
        <div className="hero__card hero__card--secondary">
          <span>SkinFlow Hydro Boost</span>
          <strong>310 ر.س</strong>
          <p>ترطيب عميق، إشراقة فورية، مكونات طبيعية.</p>
        </div>
      </div>
    </section>
  );
}
