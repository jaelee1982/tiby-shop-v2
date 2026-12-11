// 都道府県別 店舗一覧 — 서버에서 텍스트로 출력 (2026-12-11, 구글 AI 점검).
// 지도·검색(StoreFinder)은 JS로만 그려져 검색엔진이 매장 이름을 읽기 어렵다 → 같은 데이터를 텍스트로도 둔다.
// 데이터: lib/storesData.ts(ops 자동 발행) + lib/storeStations.ts(최근접역·현 코드). 손으로 고치지 않는다.
import { stores } from "@/lib/storesData";
import { STORE_STATIONS } from "@/lib/storeStations";
import { PREFECTURES } from "@/lib/shipping";

// PREFECTURES 는 JIS 코드 순(01 北海道 … 47 沖縄)이라 코드 → 이름으로 바로 쓴다.
const prefName = (code: string | undefined): string => {
  const n = code ? parseInt(code, 10) : NaN;
  return n >= 1 && n <= PREFECTURES.length ? PREFECTURES[n - 1] : "その他";
};

export function StoreDirectory() {
  const groups = new Map<string, { code: string; prefCode: string; stores: typeof stores }>();
  for (const s of stores) {
    const prefCode = STORE_STATIONS[s.code]?.pref ?? "99";
    const name = prefName(prefCode);
    const g = groups.get(name) ?? { code: name, prefCode, stores: [] };
    g.stores.push(s);
    groups.set(name, g);
  }
  const ordered = [...groups.values()].sort((a, b) => a.prefCode.localeCompare(b.prefCode));

  return (
    <section className="t-store-dir" aria-labelledby="store-dir-title">
      <h2 id="store-dir-title">都道府県別 店舗一覧（全{stores.length}店舗）</h2>
      <p>TIBY ヘアパフュームは、以下のドン・キホーテ各店でお取り扱いしています。取扱状況は店舗により異なります。</p>
      {ordered.map((g) => (
        <details key={g.code}>
          <summary>
            {g.code}（{g.stores.length}店舗）
          </summary>
          <ul>
            {[...g.stores]
              .sort((a, b) => a.full_name.localeCompare(b.full_name, "ja"))
              .map((s) => {
                const st = STORE_STATIONS[s.code];
                return (
                  <li key={s.id}>
                    {s.full_name}
                    {st && st.dist_m <= 2000 && <span>最寄り：{st.station}駅</span>}
                  </li>
                );
              })}
          </ul>
        </details>
      ))}
    </section>
  );
}
