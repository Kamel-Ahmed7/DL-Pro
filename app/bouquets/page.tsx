import type { Metadata } from "next";
import { bouquets } from "../data/bouquets";

export const metadata: Metadata = {
  title: "Bouquets | ندى الورد",
};

export default function BouquetsPage() {
  return (
    <section className="section container">
      <header className="section-header">
        <p className="eyebrow" lang="en" dir="ltr">
          Bouquets
        </p>
        <h1 className="section-title">الباقات المختارة</h1>
        <p className="section-lead">
          أربع باقات موسمية منسّقة يدويًا بدرجات العاجي والوردي الهادئ والزيتوني.
        </p>
      </header>

      <div className="bouquet-grid">
        {bouquets.map((item) => (
          <article key={item.id} className="bouquet-card">
            <div className="bouquet-media">
              <img
                src={item.image}
                alt={item.titleAr}
                className="bouquet-image"
              />
            </div>

            <div className="bouquet-body">
              <span className="bouquet-index" lang="en" dir="ltr">
                {item.index}
              </span>
              <h2 className="bouquet-title">{item.titleAr}</h2>
              <p className="bouquet-subtitle" lang="en" dir="ltr">
                {item.titleEn}
              </p>
              <p className="bouquet-notes">{item.notes}</p>
            </div>

            <div className="bouquet-footer">
              <span className="bouquet-price">{item.price}</span>
              <span className="bouquet-tag">{item.size}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
