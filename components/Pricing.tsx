// 相談案内と料金（FSP料金表 v1.4 の抜粋）
// 金額・条件を変えるときは、料金表の原本と突き合わせる

const cases = [
  "原価が合わない、製造の段取りが人に依存している",
  "赤字の事業や工場を立て直したい",
  "譲り受けた工場や店舗の現場を、一つにまとめたい",
];

// 名称と括弧書きを分けて持つ（狭い画面で括弧の前で改行させるため）
const rows = [
  { menu: "初回面談", menuNote: "（60〜90分）", price: "無料", priceNote: "（同じお客様につき1回）" },
  { menu: "スポット相談", menuNote: "（90分）", price: "5万円／回" },
  { menu: "顧問契約", menuNote: "（月1回の面談から）", price: "月5万円から" },
  { menu: "事業診断", menuNote: "（3〜4週間）", price: "30万円から" },
  { menu: "プロジェクト型", menuNote: "（3か月）", price: "60万円から" },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-[120px] max-md:py-20 bg-white [word-break:auto-phrase]">
      <div className="max-w-[1100px] mx-auto px-8 max-sm:px-5">
        <span className="block w-[1.5px] h-[38px] mb-7" style={{ background: "#B8860B" }} />
        <div className="font-c text-[12px] tracking-[0.55em] text-gold uppercase font-semibold mb-6">
          Pricing
        </div>
        <h2 className="font-sm text-[36px] max-md:text-[28px] font-medium tracking-[0.08em] text-ink mb-8">
          ご相談と料金
        </h2>
        <p className="font-sm text-[16px] leading-[2.1] text-ink-2">
          こんなときにご相談ください。
        </p>
        <ul className="font-sm text-[15px] leading-[2.1] text-ink-2 mt-3 pl-5 list-disc marker:text-gold">
          {cases.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>

        <table className="w-full max-w-[760px] mt-12 border-collapse font-sm text-[15px] max-sm:text-[14px]">
          <thead>
            <tr style={{ borderBottom: "1px solid #B8860B" }}>
              {/* スマホ幅では料金側を広くして、括弧書きが途中で折れないようにする */}
              <th scope="col" className="text-left py-3 pr-4 max-sm:pr-2 font-medium text-ink-2 max-sm:w-[46%]">
                内容
              </th>
              <th scope="col" className="text-left py-3 font-medium text-ink-2">
                料金（税別）
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.menu} style={{ borderBottom: "1px solid #E5DDDF" }}>
                <td className="py-4 pr-4 max-sm:pr-2 align-top text-ink">
                  <span className="inline-block">{r.menu}</span>
                  <span className="inline-block">{r.menuNote}</span>
                </td>
                <td className="py-4 align-top text-ink">
                  <span className="inline-block">{r.price}</span>
                  {r.priceNote && <span className="inline-block">{r.priceNote}</span>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <p className="font-sm text-[14px] leading-[2.1] text-ink-2 mt-10">
          <span className="block">
            問い合わせフォームに、業態と、いま困っていることを2〜3行でお書きください。
          </span>
          <span className="block">
            土日祝と年末年始<span className="inline-block">（12月29日〜1月3日）</span>を除く48時間以内にお返事します。
          </span>
          <span className="block">
            内容や時期によっては、お受けできない場合や、開始時期をご相談する場合があります。
          </span>
        </p>
      </div>
    </section>
  );
}
