import Link from "next/link";
import Image from "next/image";
import { Product, concernLabel, formatYen } from "@/data/products";
import Reveal from "@/components/ui/Reveal";

function HomeCard({ product }: { product: Product }) {
  const m = product.metafields;
  const sub = product.variants.find((v) => v.sellingPlan === "subscription");
  return (
    <Link
      href={`/products/${product.handle}`}
      className="group block bg-white border border-pharma-line hover:border-pharma-ink-soft/40 transition-colors"
    >
      <div className="relative aspect-square bg-[#fbfbf9] overflow-hidden">
        <Image
          src={product.images[0].url}
          alt={product.title}
          fill
          sizes="(max-width:768px) 90vw, 30vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-5">
        <p className="font-jost text-[10px] tracking-[0.16em] text-pharma-ink-soft uppercase">
          {m.nameEn}
        </p>
        <h4 className="font-serif-jp text-lg mt-1.5">{product.title}</h4>
        <p className="font-jost text-[11px] text-pharma-ink-soft mt-1">{m.volume}</p>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {m.concerns.map((c) => (
            <span
              key={c}
              className="font-sans-jp text-[10px] text-pharma-ink-soft border border-pharma-line rounded-full px-2 py-0.5"
            >
              #{concernLabel(c)}
            </span>
          ))}
        </div>

        <div className="flex items-end justify-between mt-4">
          <div>
            <p className="font-jost text-[11px] text-pharma-ink-soft line-through">
              {formatYen(product.priceRange.maxVariantPrice)}
            </p>
            <p className="font-jost text-pharma-burgundy text-lg leading-none">
              {sub && formatYen(sub.price)}
              <span className="text-[10px] ml-1 tracking-wide">定期</span>
            </p>
          </div>
          <span className="font-jost text-[10px] tracking-[0.15em] uppercase border-b border-pharma-ink pb-0.5 group-hover:border-pharma-burgundy group-hover:text-pharma-burgundy transition-colors">
            詳細を見る
          </span>
        </div>
      </div>
    </Link>
  );
}

function ColumnHeading({
  en,
  accent,
}: {
  en: string;
  accent: "pink" | "gold";
}) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <h3 className="font-jost tracking-[0.22em] uppercase text-sm">{en}</h3>
      <span
        className={`flex-1 h-px ${
          accent === "gold" ? "bg-pharma-gold" : "bg-pharma-pink-accent"
        }`}
      />
    </div>
  );
}

export default function ProductGrid({ products }: { products: Product[] }) {
  const daily = products.filter((p) => p.metafields.categoryId === "daily");
  const premium = products.filter((p) => p.metafields.categoryId === "premium");

  return (
    <section id="hair-mask" className="py-20 md:py-28">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <Reveal className="text-center mb-14">
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
            Line Up
          </p>
          <h2 className="font-cormorant text-3xl md:text-4xl tracking-wide mt-3">
            Hair Mask Series
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* DAILY */}
          <Reveal className="p-6 md:p-8 bg-pharma-pink/15 border border-pharma-pink/40">
            <ColumnHeading en="DAILY CARE" accent="pink" />
            <p className="font-sans-jp text-[13px] text-pharma-ink-soft mb-7 leading-relaxed">
              毎日のケアで、蓄積ダメージを整える。デイリーに使える補修ヘアマスク。
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {daily.map((p) => (
                <HomeCard key={p.handle} product={p} />
              ))}
            </div>
          </Reveal>

          {/* PREMIUM */}
          <Reveal delay={0.1} className="p-6 md:p-8 bg-pharma-cream border border-pharma-line">
            <ColumnHeading en="PREMIUM CARE" accent="gold" />
            <p className="font-sans-jp text-[13px] text-pharma-ink-soft mb-7 leading-relaxed">
              製薬基準の美容カプセル処方。サロン系高機能の集中補修ヘアマスク。
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {premium.map((p) => (
                <HomeCard key={p.handle} product={p} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
