import type { Metadata } from "next";
import { baseOpenGraph } from "@/lib/seo";
import { StoreFinder } from "@/components/stores/StoreFinder";
import { StoreDirectory } from "@/components/stores/StoreDirectory";

// 구 tiby.me/stores(볼트 배포 SPA)를 쇼핑몰 자체 페이지로 이관 — netlify.toml 의 /stores 프록시는 제거됨.
// 매장 데이터는 lib/storesData.ts (ops 가 매주 자동 발행). 지도는 지구본 하나 — 검색·현재지 찾기 포함 (2026-09-10).
export const metadata: Metadata = {
  title: "店舗一覧 | Tiby — Hair Perfume",
  description: "TIBYヘアパフュームが買える全国のドン・キホーテ店舗マップ。お近くの店舗を検索できます。",
  openGraph: {
    ...baseOpenGraph,
    url: "/stores",
    title: "TIBY ヘアパフューム | 店舗一覧",
    description: "全国のドン・キホーテで販売中",
  },
  alternates: { canonical: "/stores" },
};

export default function StoresPage() {
  return (
    <div className="t-page t-static-page">
      <StoreFinder />
      <StoreDirectory />
    </div>
  );
}
