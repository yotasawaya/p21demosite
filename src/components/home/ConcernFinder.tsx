import Link from "next/link";
import { CONCERNS } from "@/data/products";
import Reveal from "@/components/ui/Reveal";

export default function ConcernFinder() {
  return (
    <section
      className="py-20 md:py-28"
      style={{
        background: "linear-gradient(120deg, #FDF5F5 0%, #F5EEF8 100%)",
      }}
    >
      <div className="max-w-content mx-auto px-5 md:px-8 text-center">
        <Reveal>
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
            Concern Finder
          </p>
          <h2 className="font-serif-jp font-light text-2xl md:text-[2rem] mt-4">
            あなたの髪悩みはどれ？
          </h2>
          <p className="font-sans-jp text-sm text-pharma-ink-soft mt-3">
            気になる悩みを選ぶと、おすすめのヘアマスクが見つかります。
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3 mt-10 max-w-2xl mx-auto">
            {CONCERNS.map((c) => (
              <Link
                key={c.id}
                href={`/collections/hair-mask?concern=${c.id}`}
                className="font-sans-jp text-sm bg-white/70 hover:bg-white border border-white hover:border-pharma-pink-accent text-pharma-ink px-6 py-3 transition-all hover:shadow-sm"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
