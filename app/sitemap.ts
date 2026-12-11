import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { SITE_URL } from "@/lib/seo";

// 검색엔진에 알릴 공개 페이지 목록. 결제·마이페이지·퀘스트(noindex)는 넣지 않는다.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    ...products.map((p) => `/products/${p.slug}`),
    "/faq",
    "/stores",
    "/quiz",
    "/layering",
    "/contact",
    "/legal/policy",
    "/legal/tokushoho",
    "/legal/terms",
    "/legal/privacy",
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
