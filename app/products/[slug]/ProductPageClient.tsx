import Link from "next/link";
import { getProduct } from "@/lib/products";
import { SKUS, SLUG_TO_SKU, SKU_ORDER } from "@/lib/skus";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { CATALOG, compactPrice, displayedPrice, type SingleItemId } from "@/lib/commerce";
import { isTodo, siteConfig } from "@/lib/site";

// 상품 후기(「みんなの、ズルい体験。」)는 출처가 확인될 때까지 비공개 (2026-12-11, 구글 AI 점검).
// 실제 구매 후기로 확인되면 출처를 함께 표기하고 true 로 되돌린다. 데이터는 lib/products.ts 에 그대로 있다.
const SHOW_REVIEWS = false;

// Rich product detail page — existing content (lib/products.ts) re-skinned in the
// TIBY Design System tone. Hero · problem · fragrance notes · scenes · reviews · cross-sell.
export function ProductPageClient({ slug }: { slug: string }) {
  const product = getProduct(slug);
  const skuId = SLUG_TO_SKU[slug] ?? "love";
  const sku = SKUS[skuId];
  if (!product) return null;
  const itemId = slug as SingleItemId;
  const item = CATALOG[itemId];
  const price = displayedPrice(itemId);

  const accent = sku.cap; // deeper, readable accent
  const others = SKU_ORDER.filter((id) => id !== skuId);
  const noteStages: { stage: string; list: string; desc: string }[] = [
    { stage: "Top", list: product.notes.top, desc: product.notesDesc.top },
    { stage: "Middle", list: product.notes.mid, desc: product.notesDesc.mid },
    { stage: "Base", list: product.notes.base, desc: product.notesDesc.base },
  ];

  return (
    <div className="t-page">
      {/* ── HERO ── */}
      <section
        className="t-hero"
        style={{ background: `linear-gradient(180deg, color-mix(in oklab, ${sku.accent} 12%, #FBF7F2) 0%, #FBF7F2 60%, #F6F1EC 100%)` }}
      >
        <div className="t-hero-grid">
          <div className="t-hero-media">
            <div className="t-hero-halo" style={{ background: `radial-gradient(circle at 50% 55%, color-mix(in oklab, ${sku.accent} 24%, #fff) 0%, transparent 65%)` }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="t-bottle-img" src={product.image} alt={`TIBY ヘアパフューム ${product.name}`} />
          </div>
          <div className="t-hero-copy">
            {/* H1 = 브랜드·카테고리 + 카피 + 제품명 (2026-12-11 — 제품명이 H1에 없던 문제 수정, 화면 모양은 그대로) */}
            <h1 className="t-pdp-h1">
              <span className="t-breadcrumb">TIBY ヘアパフューム · {sku.act.split(" · ")[0]}</span>
              <span className="t-hero-jp">{sku.jp}</span>
              <span className="t-hero-latin">{product.name}</span>
            </h1>
            <p className="t-pdp-tagline">{product.tagline}</p>
            <div className="t-family">{product.profile}</div>

            <div className="t-price-row" style={{ marginTop: 24 }}>
              <div className="t-price-box">
                <div className="t-price">{price.exclTax}<span>税抜</span></div>
                <div className="t-price-tax">税込 {price.inclTax} · Hair Perfume 30ml</div>
              </div>
              <AddToCartButton id={itemId} />
            </div>
            <div className="t-trust">
              <span>SNSで話題 ✨</span><span>·</span><span>全国のドン・キホーテでも取扱中</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── THE PROBLEM ── */}
      <section className="t-pdp-section">
        <div className="t-section-head">
          <div className="t-eyebrow" style={{ color: accent }}>Why hair perfume</div>
          <h2 className="t-h2-jp">髪が一番、ニオイをまとう場所。</h2>
        </div>
        <div className="t-pdp-problems">
          {product.problems.map((p, i) => (
            <div key={i} className="t-pdp-problem">
              <span className="em">{p.em}</span>
              <span className="tx">{p.text}</span>
            </div>
          ))}
        </div>
        <p className="t-pdp-concept">{product.concept}</p>
      </section>

      {/* ── FRAGRANCE NOTES ── */}
      <section style={{ background: `color-mix(in oklab, ${sku.body} 12%, #F9F3F5)` }}>
        <div className="t-pdp-section">
          <div className="t-section-head">
            <div className="t-eyebrow" style={{ color: accent }}>Scent notes · {product.name}</div>
            <h2 className="t-h2-jp">{sku.copy}</h2>
          </div>
          <div className="t-notes-row">
            {noteStages.map((n) => (
              <div key={n.stage} className="t-note-card" style={{ ["--note-accent" as string]: accent }}>
                <div className="t-note-stage">{n.stage}</div>
                <div className="t-note-list">{n.list}</div>
                <div className="t-note-desc">{n.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EVERY SCENE ── */}
      <section className="t-pdp-section">
        <div className="t-section-head">
          <div className="t-eyebrow" style={{ color: accent }}>Every scene</div>
          <h2 className="t-h2-jp">毎日の、いろんな瞬間に。</h2>
        </div>
        <div className="t-scenes-grid">
          {product.scenes.map((s, i) => (
            <div key={i} className="t-scene-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.image} alt={s.title} />
              <div className="t-scene-overlay">
                <div className="t-scene-cat">{s.category}</div>
                <div className="t-scene-title">{s.title}</div>
                <div className="t-scene-sub">{s.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── REVIEWS ── (SHOW_REVIEWS 참고) */}
      {SHOW_REVIEWS && <section style={{ background: "#FFF8F4" }}>
        <div className="t-pdp-section">
          <div className="t-section-head">
            <div className="t-eyebrow" style={{ color: accent }}>Real voices</div>
            <h2 className="t-h2-jp">みんなの、ズルい体験。</h2>
          </div>
          <div className="t-reviews-grid">
            {product.reviews.map((r, i) => (
              <div key={i} className="t-review-card">
                <div className="t-review-stars">{"★".repeat(r.stars)}{"☆".repeat(5 - r.stars)}</div>
                <div className="t-review-text">{r.text}</div>
                <div className="t-review-author">{r.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>}

      {/* ── PRODUCT DETAILS ── 검색·AI가 읽는 상품 기본 정보 (2026-12-11). 全成分 은 lib/commerce.ts 에 입력되면 자동 표시. */}
      <section className="t-pdp-section">
        <div className="t-section-head">
          <div className="t-eyebrow" style={{ color: accent }}>Product details</div>
          <h2 className="t-h2-jp">商品情報</h2>
        </div>
        <div className="t-pdp-specs">
          <table className="t-legal-table">
            <tbody>
              <tr><th>商品名</th><td>TIBY ヘアパフューム {product.name}</td></tr>
              <tr><th>内容量</th><td>{item.volume}</td></tr>
              <tr><th>香調</th><td>{sku.family}</td></tr>
              <tr>
                <th>価格</th>
                <td>
                  {compactPrice(itemId)}
                  <br />
                  <small>※公式オンラインストアの価格です。販売店によって価格は異なります。</small>
                </td>
              </tr>
              <tr><th>使い方</th><td>{item.usage}</td></tr>
              {!isTodo(item.ingredients) && <tr><th>全成分</th><td>{item.ingredients}</td></tr>}
              <tr><th>使用上の注意</th><td>{item.warnings}</td></tr>
              <tr><th>販売業者</th><td>{siteConfig.companyLegalName}</td></tr>
              <tr>
                <th>お取り扱い</th>
                <td>
                  公式オンラインストア・全国のドン・キホーテ（<Link href="/stores">店舗を探す</Link>）
                </td>
              </tr>
            </tbody>
          </table>
          <p className="t-pdp-specs-more"><Link href="/faq">よくある質問を見る →</Link></p>
        </div>
      </section>

      {/* ── CROSS-SELL ── */}
      <section className="t-pdp-section">
        <div className="t-section-head">
          <div className="t-eyebrow" style={{ color: accent }}>Discover more</div>
          <h2 className="t-h2-jp">ほかの香りも、試してみる？</h2>
        </div>
        <div className="t-arc-row" style={{ gridTemplateColumns: "repeat(2, 1fr)", maxWidth: 720, margin: "0 auto" }}>
          {others.map((id) => {
            const s = SKUS[id];
            return (
              <Link key={id} className="t-arc-card" href={`/products/${s.slug}`}>
                <div className="t-arc-swatch" style={{ background: `color-mix(in oklab, ${s.accent} 55%, ${s.body})` }}>
                  <span className="t-arc-act">Act {SKU_ORDER.indexOf(id) + 1}</span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img className="t-bottle-img" src={s.front} alt={s.name} />
                </div>
                <div className="t-arc-meta">
                  <div className="t-arc-name">{s.name}</div>
                  <div className="t-arc-jp">{s.jp}</div>
                  <div className="t-arc-family">{s.family}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── STICKY MOBILE CTA ── */}
      <div className="t-sticky-buy">
        <div className="t-sticky-buy-info">
          <div className="t-sticky-buy-name">{product.name}</div>
          <div className="t-sticky-buy-price">{compactPrice(itemId)}</div>
        </div>
        <AddToCartButton id={itemId} className="t-cta t-cta-sm" />
      </div>
    </div>
  );
}
