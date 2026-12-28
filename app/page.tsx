import Link from "next/link";

export default function HomePage() {
  return (
    <section className="hero container">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="eyebrow" lang="en" dir="ltr">
            Nada Al-Ward · Zefta
          </p>
          <h1 className="hero-title">ندى الورد</h1>
          <p className="hero-lead">
            تنسيقات زهور موسمية هادئة تُجهَّز يوميًا بألوان الأرض وأوراق الزيتون
            لتناسب كل لحظة دافئة.
          </p>
          <nav className="hero-actions" aria-label="Primary actions">
            <Link href="/bouquets" className="btn btn-primary" lang="en" dir="ltr">
              Bouquets
            </Link>
            <Link href="/contact" className="btn btn-secondary" lang="en" dir="ltr">
              Contact
            </Link>
          </nav>
        </div>

        <div className="hero-frame" aria-hidden="true">
          <div className="hero-arch">
            <span className="arch-mark" lang="en" dir="ltr">
              EST. 2026
            </span>
            <span className="arch-title">ندى</span>
            <span className="arch-rule" />
            <span className="arch-sub" lang="en" dir="ltr">
              Seasonal Florals
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
