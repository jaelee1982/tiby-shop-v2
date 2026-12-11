import { notFound } from "next/navigation";
import { products, getProduct } from "@/lib/products";
import type { Metadata } from "next";
import { CATALOG, compactPrice, taxIncluded, type SingleItemId } from "@/lib/commerce";
import { siteConfig } from "@/lib/site";
import { BRAND, SEARCH_HOOK, SITE_URL, baseOpenGraph, jsonLdHtml } from "@/lib/seo";
import { ProductPageClient } from "./ProductPageClient";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  const description = `${product.tagline.replace("\n", " ")} 公式オンラインストア価格：${compactPrice(slug as SingleItemId)}。`;
  const path = `/products/${slug}`;
  // 제목 한 줄에 제품명(무엇을 파는지)과 살 이유를 함께 (2026-12-11).
  return {
    title: `${product.name}｜TIBY ヘアパフューム 30ml — ${SEARCH_HOOK}`,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...baseOpenGraph,
      title: `${product.name} — TIBY ヘアパフューム`,
      description,
      url: path,
      images: [product.image],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const item = CATALOG[slug as SingleItemId];

  // 상품 구조화 데이터 — 화면에 보이는 값만. 별점·리뷰는 넣지 않는다(후기 출처 확인 전).
  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `TIBY ヘアパフューム ${product.name} 30ml`,
    image: [product.image, product.imageSide],
    description: product.tagline,
    sku: item.sku,
    brand: { "@type": "Brand", name: BRAND.name, alternateName: [...BRAND.alternateName] },
    category: "ヘアフレグランス",
    offers: {
      "@type": "Offer",
      url: `${SITE_URL}/products/${slug}`,
      priceCurrency: "JPY",
      price: String(taxIncluded(item.price)),
      availability: item.inventoryStatus === "in_stock" ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      itemCondition: "https://schema.org/NewCondition",
      seller: { "@type": "Organization", name: siteConfig.companyLegalName },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdHtml(productJsonLd)} />
      <ProductPageClient slug={slug} />
    </>
  );
}
