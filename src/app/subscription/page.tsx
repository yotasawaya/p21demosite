import type { Metadata } from "next";
import { subscriptionFAQ } from "@/data/subscriptionFAQ";
import SubscriptionFAQ from "@/components/product/SubscriptionFAQ";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "定期購入プログラム | 20%OFF・送料無料",
  description:
    "PHARMA 21 の定期購入プログラム。通常価格から20%OFF、送料無料、いつでも解約・頻度変更・スキップが可能です。よくある質問もご確認いただけます。",
};

const BENEFITS = [
  {
    en: "20% OFF",
    title: "毎回20%OFF",
    body: "通常価格から常に20%OFF。続けるほどうれしい価格でお届けします。",
  },
  {
    en: "FREE SHIPPING",
    title: "送料無料",
    body: "回数にかかわらず、全国どこでも送料無料でお届けします。",
  },
  {
    en: "FLEXIBLE",
    title: "解約・変更自由",
    body: "次回お届けの3日前まで、マイページからいつでも解約・変更できます。",
  },
  {
    en: "YOUR PACE",
    title: "頻度が選べる",
    body: "1ヶ月 / 2ヶ月 / 3ヶ月ごとから、暮らしに合わせて選べます。",
  },
];

const FLOW = [
  { n: "01", title: "お申し込み", body: "商品ページで「定期購入」を選び、配送頻度を指定するだけ。" },
  { n: "02", title: "初回配送", body: "初回から20%OFF・送料無料でお届け。すぐにケアを始められます。" },
  { n: "03", title: "定期配送", body: "指定の頻度で自動でお届け。スキップ・変更・解約はいつでも可能。" },
];

export default function SubscriptionPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-16">
        <div className="max-w-content mx-auto px-5 md:px-8 text-center">
          <Reveal>
            <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
              Subscription Program
            </p>
            <h1 className="font-serif-jp font-light text-3xl md:text-[2.6rem] mt-4 leading-snug">
              定期購入で、続けるケアを
              <br className="hidden md:block" />
              もっと心地よく。
            </h1>
            <p className="font-sans-jp text-sm text-pharma-ink-soft mt-5 max-w-md mx-auto leading-relaxed">
              20%OFF・送料無料。あなたのペースで、無理なく続けられる定期購入プログラムです。
            </p>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="pb-8">
        <div className="max-w-content mx-auto px-5 md:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.en} delay={i * 0.06}>
              <div className="h-full border border-pharma-line bg-white p-7 flex flex-col">
                <p className="font-cormorant text-2xl text-pharma-burgundy tracking-wide">
                  {b.en}
                </p>
                <h3 className="font-serif-jp text-lg mt-3">{b.title}</h3>
                <p className="font-sans-jp text-[13px] text-pharma-ink-soft mt-3 leading-relaxed">
                  {b.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Flow */}
      <section className="py-20 md:py-24">
        <div className="max-w-content mx-auto px-5 md:px-8">
          <Reveal className="text-center mb-14">
            <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
              How it works
            </p>
            <h2 className="font-serif-jp font-light text-2xl md:text-3xl mt-3">
              ご利用の流れ
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-8">
            {FLOW.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="relative text-center px-4">
                  {i < FLOW.length - 1 && (
                    <span className="hidden md:block absolute top-5 left-[calc(50%+28px)] right-[-40%] h-px bg-pharma-line" />
                  )}
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-pharma-burgundy text-pharma-burgundy font-jost text-sm">
                    {s.n}
                  </span>
                  <h3 className="font-serif-jp text-lg mt-5">{s.title}</h3>
                  <p className="font-sans-jp text-[13px] text-pharma-ink-soft mt-2 leading-relaxed max-w-[260px] mx-auto">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-20 bg-pharma-cream">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <Reveal>
            <SubscriptionFAQ items={subscriptionFAQ} title="よくある質問" />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-pharma-burgundy text-white py-20">
        <div className="max-w-content mx-auto px-5 md:px-8 text-center">
          <h2 className="font-serif-jp font-light text-2xl md:text-3xl">
            今日から、定期購入を始める。
          </h2>
          <p className="font-sans-jp text-sm text-white/80 mt-4">
            気になるヘアマスクを選んで、20%OFFでスタート。
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/collections/hair-mask" variant="gold" size="lg">
              定期購入を始める
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
