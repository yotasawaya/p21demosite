function Stars({ value = 5 }: { value?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`5段階中 ${value}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" aria-hidden>
          <path
            d="M12 2l2.9 6.3 6.9.7-5.1 4.7 1.4 6.8L12 17.8 5.9 20.5l1.4-6.8L2.2 9l6.9-.7L12 2z"
            fill={i <= value ? "#C9A84C" : "none"}
            stroke="#C9A84C"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </span>
  );
}

const REVIEWS = [
  {
    name: "R.K さん",
    concern: "ブリーチ毛のパサつき",
    stars: 5,
    body: "ブリーチを繰り返してゴワゴワだった毛先が、1回でするんとまとまりました。香りも上品で気に入っています。",
  },
  {
    name: "M.T さん",
    concern: "うねり・広がり",
    stars: 5,
    body: "梅雨の広がりが気になって使い始めました。翌朝のまとまりが違います。定期にして正解でした。",
  },
  {
    name: "Y.S さん",
    concern: "ハリ・コシ不足",
    stars: 4,
    body: "ぺたっとしがちな髪に根元からハリが出た感じ。少し価格は高めですが、質感を考えると納得です。",
  },
];

export default function ReviewSection() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif-jp font-light text-xl md:text-2xl">
              ユーザーレビュー
            </h2>
            <div className="flex items-center gap-3 mt-3">
              <Stars value={5} />
              <span className="font-jost text-lg">4.8</span>
              <span className="font-sans-jp text-[13px] text-pharma-ink-soft">
                / 87件
              </span>
            </div>
          </div>
          <a
            href="#"
            className="font-jost text-[11px] tracking-[0.14em] uppercase border-b border-pharma-ink pb-1 self-start sm:self-auto"
          >
            すべてのレビューを見る
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((r) => (
            <div key={r.name} className="border border-pharma-line p-6 bg-white">
              <Stars value={r.stars} />
              <p className="font-jost text-[10px] tracking-wider uppercase text-pharma-ink-soft mt-3">
                お悩み：{r.concern}
              </p>
              <p className="font-sans-jp text-[13px] leading-relaxed mt-3">
                {r.body}
              </p>
              <p className="font-sans-jp text-[12px] text-pharma-ink-soft mt-4">
                — {r.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
