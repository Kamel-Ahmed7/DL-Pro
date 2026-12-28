import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact | ندى الورد",
};

export default function ContactPage() {
  return (
    <section className="section container">
      <header className="section-header">
        <p className="eyebrow" lang="en" dir="ltr">
          Contact
        </p>
        <h1 className="section-title">تواصل معنا</h1>
        <p className="section-lead">
          نسعد باستقبالكم في المتجر أو عبر الهاتف لتجهيز الباقات اليومية.
        </p>
      </header>

      <div className="contact-layout">
        <div className="contact-card">
          <span className="contact-label">العنوان</span>
          <p className="contact-value">شارع البحر، زفتى، الغربية</p>
          <p className="contact-meta">يوميًا من 10:00 صباحًا حتى 10:00 مساءً</p>
        </div>

        <div className="contact-card">
          <span className="contact-label">رقم الهاتف</span>
          <a
            href="tel:+201000000000"
            className="contact-value contact-phone"
            dir="ltr"
          >
            +20 100 000 0000
          </a>
          <p className="contact-meta">للطلبات السريعة وحجز الباقات</p>
        </div>
      </div>

      <div className="contact-back">
        <Link href="/bouquets" className="btn btn-secondary" lang="en" dir="ltr">
          Bouquets
        </Link>
      </div>
    </section>
  );
}
