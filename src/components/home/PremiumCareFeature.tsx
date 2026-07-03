import CapsuleSteps from "@/components/product/CapsuleSteps";
import Reveal from "@/components/ui/Reveal";

export default function PremiumCareFeature() {
  return (
    <section className="bg-pharma-ink text-pharma-cream py-20 md:py-28">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <Reveal className="text-center mb-14">
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-gold">
            Premium Care 共通処方
          </p>
          <h2 className="font-serif-jp font-light text-2xl md:text-[2.1rem] mt-4">
            Wアプローチ美容カプセル
          </h2>
          <p className="font-sans-jp text-sm text-pharma-cream/60 mt-4 max-w-lg mx-auto leading-relaxed">
            ダメージ補修とツヤケア、2種のカプセルが髪の水分に反応してほぐれ、
            美容成分を毛髪のすみずみへ届けます。
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <CapsuleSteps variant="dark" />
        </Reveal>
      </div>
    </section>
  );
}
