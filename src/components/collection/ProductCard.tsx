"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { CategoryBadge } from "@/components/ui/Badge";
import { Product, concernLabel, formatYen } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const m = product.metafields;
  const sub = product.variants.find((v) => v.sellingPlan === "subscription")!;
  const onetime = product.variants.find((v) => v.sellingPlan === "one-time")!;

  const addSubscription = () =>
    addItem({
      handle: product.handle,
      title: product.title,
      nameEn: m.nameEn,
      image: product.images[0].url,
      unitPrice: sub.price.amount,
      sellingPlan: "subscription",
      interval: "1month",
    });

  const addOnetime = () =>
    addItem({
      handle: product.handle,
      title: product.title,
      nameEn: m.nameEn,
      image: product.images[0].url,
      unitPrice: onetime.price.amount,
      sellingPlan: "one-time",
    });

  return (
    <div className="group bg-white border border-pharma-line flex flex-col">
      <Link href={`/products/${product.handle}`} className="relative block">
        <div className="relative aspect-square bg-[#fbfbf9] overflow-hidden">
          <Image
            src={product.images[0].url}
            alt={product.title}
            fill
            sizes="(max-width:768px) 100vw, 45vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute top-3 left-3">
            <CategoryBadge categoryId={m.categoryId} />
          </div>
          {/* hover summary */}
          <div className="absolute inset-x-0 bottom-0 bg-pharma-cream/92 backdrop-blur-sm px-5 py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 hidden md:block">
            <p className="font-sans-jp text-[12px] leading-relaxed text-pharma-ink-soft line-clamp-3">
              {product.description}
            </p>
          </div>
        </div>
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <p className="font-jost text-[10px] tracking-[0.16em] text-pharma-ink-soft uppercase">
          {m.nameEn}
        </p>
        <Link href={`/products/${product.handle}`}>
          <h3 className="font-serif-jp text-lg mt-1.5 hover:text-pharma-burgundy transition-colors">
            {product.title}
          </h3>
        </Link>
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

        <div className="mt-4 flex items-end gap-3">
          <span className="font-jost text-[12px] text-pharma-ink-soft line-through">
            {formatYen(onetime.price)}
          </span>
          <span className="font-jost text-pharma-burgundy text-xl leading-none">
            {formatYen(sub.price)}
          </span>
          <span className="font-jost text-[10px] text-pharma-burgundy border border-pharma-burgundy px-1.5 py-0.5">
            20%OFF
          </span>
        </div>

        <div className="mt-auto pt-5 space-y-2">
          <button
            onClick={addSubscription}
            className="w-full bg-pharma-burgundy text-white font-jost tracking-[0.14em] uppercase text-[11px] py-3.5 hover:bg-[#741d2b] transition-colors"
          >
            定期で購入
          </button>
          <button
            onClick={addOnetime}
            className="w-full font-jost tracking-[0.12em] uppercase text-[11px] text-pharma-ink-soft py-1.5 hover:text-pharma-ink transition-colors underline underline-offset-4 decoration-pharma-line"
          >
            通常購入で追加
          </button>
        </div>
      </div>
    </div>
  );
}
