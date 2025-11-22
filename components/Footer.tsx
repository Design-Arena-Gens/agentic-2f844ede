const footerLinks = [
  {
    title: "المساعدة",
    items: [
      { label: "الأسئلة الشائعة", href: "#" },
      { label: "سياسة الإرجاع", href: "#" },
      { label: "طرق الدفع", href: "#" }
    ]
  },
  {
    title: "خدماتنا",
    items: [
      { label: "الاشتراك الشهري", href: "#" },
      { label: "هدايا الشركات", href: "#" },
      { label: "برنامج النقاط", href: "#" }
    ]
  },
  {
    title: "تابعنا",
    items: [
      { label: "إنستغرام", href: "#" },
      { label: "تويتر", href: "#" },
      { label: "يوتيوب", href: "#" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="footer" id="support">
      <div className="container footer__grid">
        <div>
          <div className="brand brand--footer">
            <span className="brand__icon">سما</span>
            <span className="brand__text">متجر سما</span>
          </div>
          <p className="footer__about">
            تجربة تسوق عربية متكاملة مع تشكيلة مختارة من المنتجات العالمية،
            شحن سريع وخدمة عملاء مخصصة على مدار الساعة.
          </p>
        </div>

        {footerLinks.map((block) => (
          <div key={block.title}>
            <h4 className="footer__title">{block.title}</h4>
            <ul className="footer__list">
              {block.items.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span>© {new Date().getFullYear()} متجر سما. جميع الحقوق محفوظة.</span>
          <div className="footer__policies">
            <a href="#">الخصوصية</a>
            <a href="#">الشروط</a>
            <a href="#">سياسة الكوكيز</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
