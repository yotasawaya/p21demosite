import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

export default function BrandStory() {
  return (
    <section id="brand-story" className="py-20 md:py-28">
      <div className="max-w-content mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <Reveal>
          <div className="relative aspect-[4/5] bg-white border border-pharma-line overflow-hidden">
            <Image
              src="https://placehold.co/700x875/F2ECEC/4a4a4a?text=BRAND+STORY"
              alt="製薬レベルのクリーンルームで研究・製造される PHARMA 21"
              fill
              sizes="(max-width:768px) 90vw, 45vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
            Brand Story
          </p>
          <h2 className="font-cormorant text-3xl md:text-4xl mt-4 leading-tight">
            Born from a passion
            <br />
            for scalp care
          </h2>
          <div className="w-12 h-px bg-pharma-burgundy my-7" />
          <p className="font-sans-jp text-sm md:text-[15px] text-pharma-ink-soft leading-[2] max-w-xl">
            PHARMA 21は、頭皮ケアへの探究心から生まれたブランドです。「PHARMA」は製薬会社を意味し、「21」は頭皮のターンオーバー周期である21日を象徴しています。製薬レベルのクリーンルーム（空気清浄度1万クラス）で研究・製造し、薬剤師監修のもと、頭皮の微生態バランスを整える処方を追求しています。
          </p>
          <Link
            href="/#brand-story"
            className="inline-block font-jost text-[11px] tracking-[0.18em] uppercase mt-8 border-b border-pharma-ink pb-1 hover:text-pharma-burgundy hover:border-pharma-burgundy transition-colors"
          >
            ブランドについて詳しく
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
