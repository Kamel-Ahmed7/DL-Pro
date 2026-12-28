import type { Metadata } from "next";
import Nav from "./components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "ندى الورد | Nada Al-Ward",
  description: "محل زهور وباقات طبيعية موسمية في زفتى، الغربية",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <Nav />
        <main className="page-shell">{children}</main>
        <footer className="site-footer">
          <div className="container footer-inner">
            <span className="footer-brand">ندى الورد</span>
            <span className="footer-en" lang="en" dir="ltr">
              Nada Al-Ward Floral Studio
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
