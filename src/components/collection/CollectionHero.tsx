import Image from "next/image";
import { Product } from "@/data/products";

export default function CollectionHero({
  title,
  subtitle,
  products,
}: {
  title: string;
  subtitle: string;
  products: Product[];
}) {
  return (
    <section className="pt-16 md:pt-20">
      <div className="max-w-content mx-auto px-5 md:px-8 py-12 md:py-16 grid md:grid-cols-2 gap-8 items-center min-h-[46vh]">
        <div>
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
            Collection
          </p>
          <h1 className="font-cormorant text-4xl md:text-5xl tracking-wide mt-3">
            {title}
          </h1>
          <p className="font-sans-jp text-sm text-pharma-ink-soft mt-5 leading-relaxed max-w-sm">
            {subtitle}
          </p>
        </div>
        <div className="grid grid-cols-4 gap-2 md:gap-3">
          {products.slice(0, 4).map((p) => (
            <div
              key={p.handle}
              className="relative aspect-[3/4] bg-white border border-pharma-line overflow-hidden"
            >
              <Image
                src={p.images[0].url}
                alt={p.title}
                fill
                sizes="20vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
