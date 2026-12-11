// tiby.shop — 검색·AI 노출용 공통 값 (2026-12-11, 구글 AI 점검 반영).
// 구조화 데이터(JSON-LD)는 화면에 보이는 내용만 담는다. 별점·리뷰(AggregateRating/Review)는 넣지 않는다 —
// 상품 페이지 후기의 출처가 확인될 때까지.
import { siteConfig } from "@/lib/site";
import { SKUS } from "@/lib/skus";

export const SITE_URL = siteConfig.siteUrl;

/** 공유 미리보기·구조화 데이터의 기본 대표 이미지 (LOVE ME ME 정면). */
export const DEFAULT_OG_IMAGE = SKUS.love.front;

/** 검색 결과 제목·설명에 쓰는 한 줄: 무엇을 파는지 + 살 이유. 사이트 카피(「香水より軽く。それでも、夜まで。」)에서 가져옴. */
export const SEARCH_HOOK = "香水より軽く、夜まで髪に香る";

export const BRAND = {
  name: "TIBY",
  alternateName: ["Tiby", "タイビー"],
} as const;

/** JSON-LD를 <script>에 안전하게 넣는다 (Next.js JSON-LD 가이드: `<` 이스케이프). */
export function jsonLdHtml(data: unknown): { __html: string } {
  return { __html: JSON.stringify(data).replace(/</g, "\\u003c") };
}

/** 공유 미리보기 기본값 — 메타데이터는 얕게 병합되므로 openGraph 를 정의하는 페이지는 이 값을 펼쳐 쓴다. */
export const baseOpenGraph = {
  siteName: "TIBY",
  locale: "ja_JP",
  type: "website" as const,
  images: [DEFAULT_OG_IMAGE],
};
