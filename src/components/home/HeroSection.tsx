"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { Product } from "@/data/products";

export default function HeroSection({ products }: { products: Product[] }) {
  return (
    <section className="relative min-h-[100svh] flex items-center bg-pharma-cream overflow-hidden pt-16">
      {/* subtle radial wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(120% 80% at 85% 20%, #FDF5F5 0%, rgba(250,250,248,0) 55%)",
        }}
      />

      <div className="relative max-w-content mx-auto px-5 md:px-8 w-full grid md:grid-cols-2 gap-10 items-center">
        {/* Text */}
        <div className="order-2 md:order-1 py-10 md:py-0">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft"
          >
            PHARMA 21 Hair Care Series
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-serif-jp font-light text-[2.6rem] leading-[1.25] md:text-[3.5rem] md:leading-[1.22] mt-5 text-balance"
          >
            頭皮から変わる、
            <br />
            美しい髪へ。
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22 }}
            className="font-sans-jp text-sm md:text-[15px] text-pharma-ink-soft mt-6 leading-relaxed max-w-md"
          >
            薬剤師が研究・開発した、製薬レベルの処方でつくるヘアケアブランド。
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.34 }}
            className="flex flex-wrap gap-3 mt-9"
          >
            <Button href="/collections/hair-mask" variant="dark" size="lg">
              ヘアマスクを見る
            </Button>
            <Button href="/subscription" variant="outline" size="lg">
              定期購入について
            </Button>
          </motion.div>
        </div>

        {/* Layered product visuals */}
        <div className="order-1 md:order-2 relative h-[46vh] md:h-[74vh]">
          {products.slice(0, 4).map((p, i) => {
            const positions = [
              "left-[6%] top-[10%] rotate-[-8deg] z-20",
              "left-[30%] top-[4%] rotate-[-2deg] z-30",
              "left-[24%] top-[42%] rotate-[5deg] z-10",
              "left-[52%] top-[34%] rotate-[10deg] z-0",
            ];
            return (
              <motion.div
                key={p.handle}
                initial={{ opacity: 0, y: 40, rotate: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
                className={`absolute w-[40%] md:w-[42%] aspect-[3/4] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)] ${positions[i]}`}
              >
                <div className="relative w-full h-full bg-white border border-pharma-line overflow-hidden">
                  <Image
                    src={p.images[0].url}
                    alt={p.title}
                    fill
                    sizes="(max-width:768px) 40vw, 20vw"
                    priority={i < 2}
                    className="object-cover"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-pharma-ink-soft">
        <span className="font-jost text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <span className="w-px h-8 bg-pharma-line" />
      </div>
    </section>
  );
}
