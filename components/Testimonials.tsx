const testimonials = [
  {
    name: "أماني الخالدي",
    role: "مدونة تقنية",
    quote:
      "طلبت سماعات AudioWave ووصلت خلال يوم واحد! الجودة تفوقت على توقعاتي وخدمة العملاء متجاوبة جداً."
  },
  {
    name: "ليان الشهري",
    role: "مصممة أزياء",
    quote:
      "أحببت تنوع المنتجات والعروض الحصرية. التوصيل في الوقت المحدد والتغليف أنيق جداً."
  },
  {
    name: "عبدالله السالم",
    role: "رائد أعمال",
    quote:
      "برنامج النقاط والأقساط بدون فوائد جعل تجربة الشراء أسهل. منصة موثوقة بكل التفاصيل."
  }
];

export function Testimonials() {
  return (
    <section className="testimonials glass">
      <h2 className="section-title">قصص نجاح من عملائنا</h2>
      <p className="section-subtitle">
        آراء حقيقية من مجتمعنا حول المملكة والخليج.
      </p>
      <div className="testimonials__grid">
        {testimonials.map((item) => (
          <blockquote key={item.name} className="testimonial">
            <p>{item.quote}</p>
            <footer>
              <strong>{item.name}</strong>
              <span>{item.role}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  );
}
