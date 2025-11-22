import Link from "next/link";

const navItems = [
  { label: "الرئيسية", href: "#" },
  { label: "القسم الجديد", href: "#new" },
  { label: "العروض الحصرية", href: "#featured" },
  { label: "الأكثر مبيعاً", href: "#trending" },
  { label: "الدعم", href: "#support" }
];

export function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link href="/" className="brand">
          <span className="brand__icon">سما</span>
          <span className="brand__text">متجر سما</span>
        </Link>
        <nav className="nav">
          <ul className="nav__list">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="cta-group">
          <button className="cta-group__search" type="button">
            <span aria-hidden="true">🔍</span>
            <span className="sr-only">بحث</span>
          </button>
          <button className="cta-group__cart" type="button">
            <span aria-hidden="true">🛒</span>
            <span className="cart-count">3</span>
          </button>
          <a className="button-primary" href="#featured">
            تسوق الآن
          </a>
        </div>
      </div>
    </header>
  );
}
