type Feature = {
  title: string;
  description: string;
  icon: string;
};

const features: Feature[] = [
  {
    title: "شحن فائق السرعة",
    description:
      "نضمن وصول طلبك خلال 24-48 ساعة في جميع مدن المملكة مع تتبع مباشر للحالة.",
    icon: "⚡"
  },
  {
    title: "تجربة عربية متكاملة",
    description:
      "واجهة عربية بالكامل، دعم مباشر عبر واتساب، وخيارات دفع تناسبك.",
    icon: "🤝"
  },
  {
    title: "اختيارات مختارة بعناية",
    description:
      "فريق المشتريات لدينا يختبر كل منتج لضمان الجودة والأداء قبل وصوله إليك.",
    icon: "🎯"
  }
];

export function FeatureHighlight() {
  return (
    <section className="features glass">
      {features.map((feature) => (
        <div className="feature" key={feature.title}>
          <div className="feature__icon" aria-hidden="true">
            {feature.icon}
          </div>
          <div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
