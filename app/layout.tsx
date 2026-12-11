import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartProvider } from "@/components/cart/CartContext";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { siteConfig } from "@/lib/site";
import { compactPrice } from "@/lib/commerce";
import { baseOpenGraph } from "@/lib/seo";

// Fonts (Jost · Montserrat · Noto Serif/Sans JP) are loaded via the design-system
// @import in globals.css — see TIBY Design System colors_and_type.css §4.2.

// 사이트 공통 기본값. canonical·og:url 은 페이지마다 따로 지정한다
// (여기에 두면 모든 하위 페이지가 홈 주소를 물려받는다 — 2026-12-11 수정).
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: "Tiby — Hair Perfume（ヘアパフューム）",
  description: `${siteConfig.masterCopy} Tiby Hair Perfume 30mL — 公式オンラインストア価格：${compactPrice("love-me-me")}。`,
  openGraph: {
    ...baseOpenGraph,
    title: "Tiby — Hair Perfume",
    description: `すれ違った瞬間の、ズルい残り香。公式オンラインストア価格：${compactPrice("love-me-me")}`,
  },
  twitter: {
    card: "summary_large_image",
    site: "@tiby_japan",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
