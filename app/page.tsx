import type { Metadata } from "next";
import { Storefront } from "@/components/home/Storefront";
import { siteConfig } from "@/lib/site";
import { compactPrice } from "@/lib/commerce";
import { stores } from "@/lib/storesData";
import { BRAND, DEFAULT_OG_IMAGE, SEARCH_HOOK, SITE_URL, baseOpenGraph, jsonLdHtml } from "@/lib/seo";

const homeTitle = `TIBY（タイビー）ヘアパフューム 公式オンラインストア｜${SEARCH_HOOK}`;
const homeDescription = `髪につける香水、TIBY（タイビー）ヘアパフューム。${SEARCH_HOOK}30ml。LOVE ME ME・HUG ME ME・KISS ME MEの3種類。全国のドン・キホーテ${stores.length}店舗でも販売中。公式オンラインストア価格：${compactPrice("love-me-me")}。`;

export const metadata: Metadata = {
  title: homeTitle,
  description: homeDescription,
  alternates: { canonical: "/" },
  openGraph: {
    ...baseOpenGraph,
    title: homeTitle,
    description: homeDescription,
    url: "/",
  },
};

// 홈 구조화 데이터 — 사이트 이름(WebSite)과 운영 주체(OnlineStore). 값은 lib/site.ts 와 같다.
const homeJsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: BRAND.name,
    alternateName: [...BRAND.alternateName],
    url: `${SITE_URL}/`,
    inLanguage: "ja",
  },
  {
    "@context": "https://schema.org",
    "@type": "OnlineStore",
    name: "TIBY 公式オンラインストア",
    legalName: siteConfig.companyLegalName,
    url: `${SITE_URL}/`,
    image: DEFAULT_OG_IMAGE,
    email: siteConfig.contactEmail,
    telephone: `+81-${siteConfig.phone.replace(/^0/, "")}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address,
      addressCountry: "KR",
    },
    brand: { "@type": "Brand", name: BRAND.name, alternateName: [...BRAND.alternateName] },
    sameAs: [siteConfig.instagram, siteConfig.x, "https://www.qoo10.jp/shop/TIBY"],
  },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(homeJsonLd)} />
      <Storefront />
    </>
  );
}
