import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { SKUS, SKU_ORDER } from "@/lib/skus";
import { products } from "@/lib/products";
import { CATALOG, compactPrice } from "@/lib/commerce";
import { SHIPPING_FEE_REMOTE, SHIPPING_FEE_STANDARD, PAYMENT_METHODS, convenienceEnabled } from "@/lib/shipping";
import { stores } from "@/lib/storesData";
import { baseOpenGraph } from "@/lib/seo";

// よくある質問 — 2026-12-11 구글 AI 점검으로 신설. 답은 사이트에 이미 있는 값(lib/*)에서만 가져온다.
// 全成分・原産国 은 lib/commerce.ts 에 입력된 뒤 질문을 추가할 것 (지금은 미입력이라 넣지 않음).
const title = "よくある質問 | TIBY ヘアパフューム";
const description = "TIBY（タイビー）ヘアパフュームのよくある質問。香水との違い、香りの種類、使い方、販売店舗、価格、送料・お届け日数、支払い方法、返品について。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/faq" },
  openGraph: { ...baseOpenGraph, url: "/faq", title, description },
};

export default function FaqPage() {
  const usage = CATALOG["love-me-me"].usage;
  const payments = PAYMENT_METHODS.filter((m) => m.id === "card" || convenienceEnabled());

  const faqs: { q: string; a: React.ReactNode }[] = [
    {
      q: "ヘアパフュームとは？香水とどう違いますか？",
      a: "髪につけるための香りのアイテムです。TIBY ヘアパフュームは香水より軽く、ベタつかない使い心地。髪が動くたびに香り、夜まで香りが続きます。",
    },
    {
      q: "香りは何種類ありますか？",
      a: (
        <>
          3種類です。
          {SKU_ORDER.map((id) => {
            const s = SKUS[id];
            const p = products.find((x) => x.slug === s.slug);
            return (
              <span key={id} style={{ display: "block", marginTop: 6 }}>
                ・<Link href={`/products/${s.slug}`}>{s.name}</Link>（{s.family}）：{p?.tagline}
              </span>
            );
          })}
          <span style={{ display: "block", marginTop: 6 }}>
            迷ったら<Link href="/quiz">香り診断</Link>で、5つの質問からぴったりの1本がわかります。
          </span>
        </>
      ),
    },
    { q: "どうやって使いますか？", a: usage },
    {
      q: "どこで買えますか？",
      a: (
        <>
          公式オンラインストアのほか、全国のドン・キホーテ{stores.length}店舗で販売しています。お近くの店舗は
          <Link href="/stores">店舗一覧</Link>で探せます。取扱状況は店舗により異なります。
        </>
      ),
    },
    {
      q: "価格はいくらですか？",
      a: `公式オンラインストアでは各${compactPrice("love-me-me")}、3本セット${compactPrice("trio-set")}です。販売店によって価格は異なります。`,
    },
    {
      q: "送料と、届くまでの日数は？",
      a: `送料は全国一律${SHIPPING_FEE_STANDARD}円（北海道・沖縄は${SHIPPING_FEE_REMOTE}円）です。ご注文確認後、通常1〜2営業日以内に日本国内の倉庫から発送し、発送後1〜3日でお届けします（一部地域・離島を除く）。`,
    },
    {
      q: "支払い方法は？",
      a: payments.map((m) => `${m.label}（${m.note}）`).join("、") + "に対応しています。",
    },
    {
      q: "返品・交換はできますか？",
      a: (
        <>
          お客様都合による返品・交換はお受けしていません。初期不良・液漏れ・破損・誤配送の場合は、商品到着後7日以内にお問い合わせください。詳しくは
          <Link href="/legal/policy">キャンセル・返品・交換・配送ポリシー</Link>をご覧ください。
        </>
      ),
    },
    {
      q: "大きさはどのくらいですか？",
      a: `内容量${CATALOG["love-me-me"].volume}、高さ約9cm。クレジットカードと同じ高さで、ポーチや通勤バッグにも入ります。`,
    },
    {
      q: "問い合わせ先は？",
      a: (
        <>
          <a href={`mailto:${siteConfig.customerSupportEmail}`}>{siteConfig.customerSupportEmail}</a>
          までメールでご連絡ください（ご返信には2〜3営業日いただく場合があります）。
        </>
      ),
    },
  ];

  return (
    <div className="t-page t-static-page">
      <div className="t-static-inner">
        <div className="t-static-head">
          <div className="t-eyebrow">FAQ</div>
          <h1 className="t-h2-jp">よくある質問</h1>
          <p className="t-static-lead">TIBY（タイビー）ヘアパフュームについて、よくいただくご質問をまとめました。</p>
        </div>
        <dl className="t-faq">
          {faqs.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
