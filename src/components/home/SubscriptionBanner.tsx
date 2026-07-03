import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

const BENEFITS = [
  "通常価格から20%OFF",
  "送料無料",
  "いつでも解約・変更可能",
  "配送頻度が選べる（1ヶ月 / 2ヶ月 / 3ヶ月）",
];

export default function SubscriptionBanner() {
  return (
    <section className="bg-pharma-burgundy text-white py-20 md:py-24">
      <div className="max-w-content mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-gold">
            Subscription
          </p>
          <h2 className="font-serif-jp font-light text-2xl md:text-[2rem] mt-4 leading-snug">
            定期購入で、毎日のケアを
            <br className="hidden md:block" />
            もっとスマートに
          </h2>
          <div className="mt-8">
            <Button href="/subscription" variant="gold" size="lg">
              定期購入を始める
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="space-y-4">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-center gap-4">
                <span className="shrink-0 w-6 h-6 rounded-full border border-pharma-gold flex items-center justify-center text-pharma-gold">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 12l4 4L19 6" />
                  </svg>
                </span>
                <span className="font-sans-jp text-[15px]">{b}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
