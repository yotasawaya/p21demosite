import Link from "next/link";
import Image from "next/image";
import { Product, concernLabel, formatYen } from "@/data/products";

export default function RelatedProducts({
  products,
}: {
  products: Product[];
}) {
  return (
    <section className="py-16 md:py-24 bg-pharma-cream">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <h2 className="font-serif-jp font-light text-xl md:text-2xl mb-2">
          他のお悩みにはこちら
        </h2>
        <p className="font-sans-jp text-[13px] text-pharma-ink-soft mb-10">
          髪悩みに合わせて選べる、他のヘアマスク。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {products.map((p) => {
            const m = p.metafields;
            const sub = p.variants.find((v) => v.sellingPlan === "subscription")!;
            return (
              <Link
                key={p.handle}
                href={`/products/${p.handle}`}
                className="group block bg-white border border-pharma-line"
              >
                <div className="relative aspect-square bg-[#fbfbf9] overflow-hidden">
                  <Image
                    src={p.images[0].url}
                    alt={p.title}
                    fill
                    sizes="(max-width:768px) 90vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <p className="font-jost text-[9px] tracking-[0.16em] uppercase text-pharma-ink-soft">
                    {m.nameEn}
                  </p>
                  <h3 className="font-serif-jp text-base mt-1">{p.title}</h3>
                  <p className="font-sans-jp text-[11px] text-pharma-ink-soft mt-2 leading-relaxed">
                    こんな方に：
                    {concernLabel(m.concerns[0])}が気になる方
                  </p>
                  <p className="font-jost text-pharma-burgundy text-sm mt-2">
                    {formatYen(sub.price)}
                    <span className="text-[10px] ml-1">定期</span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
