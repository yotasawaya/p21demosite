"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart, DeliveryInterval, SellingPlan } from "@/context/CartContext";
import { Product, formatYen } from "@/data/products";

const INTERVALS: { id: DeliveryInterval; label: string }[] = [
  { id: "1month", label: "1ヶ月ごと" },
  { id: "2month", label: "2ヶ月ごと" },
  { id: "3month", label: "3ヶ月ごと" },
];

const SUB_BENEFITS = ["送料無料", "いつでも解約可", "1回ごとにスキップ可"];

export default function PurchaseOption({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();
  const [plan, setPlan] = useState<SellingPlan>("subscription");
  const [interval, setInterval] = useState<DeliveryInterval>("1month");

  const sub = product.variants.find((v) => v.sellingPlan === "subscription")!;
  const onetime = product.variants.find((v) => v.sellingPlan === "one-time")!;
  const current = plan === "subscription" ? sub : onetime;

  const buildItem = () => ({
    handle: product.handle,
    title: product.title,
    nameEn: product.metafields.nameEn,
    image: product.images[0].url,
    unitPrice: current.price.amount,
    sellingPlan: plan,
    interval: plan === "subscription" ? interval : undefined,
  });

  const addToCart = () => addItem(buildItem());
  const buyNow = () => {
    addItem(buildItem());
    openCart();
  };

  return (
    <div className="border border-pharma-line bg-white p-6 md:p-7">
      {/* Plan radios */}
      <div className="grid grid-cols-2 gap-3">
        <PlanRadio
          active={plan === "subscription"}
          onClick={() => setPlan("subscription")}
          label="定期購入"
          note="20%OFF・送料無料"
          recommended
        />
        <PlanRadio
          active={plan === "one-time"}
          onClick={() => setPlan("one-time")}
          label="通常購入"
          note="一回のみのお届け"
        />
      </div>

      {/* Price + details */}
      <div className="mt-6 min-h-[132px]">
        <AnimatePresence mode="wait">
          {plan === "subscription" ? (
            <motion.div
              key="sub"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-end gap-3">
                <span className="font-jost text-sm text-pharma-ink-soft line-through">
                  {formatYen(onetime.price)}
                </span>
                <span className="font-jost text-3xl text-pharma-burgundy leading-none">
                  {formatYen(sub.price)}
                </span>
                <span className="font-jost text-[10px] text-white bg-pharma-burgundy px-2 py-1">
                  20%OFF
                </span>
              </div>
              <p className="font-jost text-[11px] text-pharma-ink-soft mt-1">
                （税込）
              </p>

              {/* Interval */}
              <div className="mt-5">
                <p className="font-sans-jp text-[12px] text-pharma-ink-soft mb-2">
                  配送頻度
                </p>
                <div className="flex gap-2">
                  {INTERVALS.map((iv) => (
                    <button
                      key={iv.id}
                      onClick={() => setInterval(iv.id)}
                      className={`flex-1 font-sans-jp text-[12px] py-2.5 border transition-colors ${
                        interval === iv.id
                          ? "border-pharma-burgundy text-pharma-burgundy bg-pharma-burgundy/5"
                          : "border-pharma-line text-pharma-ink-soft hover:border-pharma-ink-soft"
                      }`}
                    >
                      {iv.label}
                    </button>
                  ))}
                </div>
              </div>

              <ul className="flex flex-wrap gap-x-4 gap-y-1 mt-4">
                {SUB_BENEFITS.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-1.5 font-sans-jp text-[12px] text-pharma-ink-soft"
                  >
                    <Check /> {b}
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : (
            <motion.div
              key="one"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="flex items-end gap-3">
                <span className="font-jost text-3xl leading-none">
                  {formatYen(onetime.price)}
                </span>
                <span className="font-jost text-[11px] text-pharma-ink-soft mb-1">
                  （税込）
                </span>
              </div>
              <div className="mt-5 bg-pharma-pink/20 border border-pharma-pink/50 px-4 py-3">
                <p className="font-sans-jp text-[12px] text-pharma-ink leading-relaxed">
                  定期購入なら
                  <span className="text-pharma-burgundy font-normal">
                    {" "}
                    {formatYen(sub.price)}（20%OFF・送料無料）
                  </span>
                  。いつでも解約できます。
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CTAs */}
      <div className="mt-6 space-y-3">
        <button
          onClick={addToCart}
          className={`w-full font-jost tracking-[0.15em] uppercase text-xs py-4 text-white transition-colors ${
            plan === "subscription"
              ? "bg-pharma-burgundy hover:bg-[#741d2b]"
              : "bg-pharma-ink hover:bg-black"
          }`}
        >
          カートに追加
        </button>
        <button
          onClick={buyNow}
          className="w-full font-jost tracking-[0.15em] uppercase text-xs py-4 border border-pharma-ink text-pharma-ink hover:bg-pharma-ink hover:text-pharma-cream transition-colors"
        >
          今すぐ購入
        </button>
      </div>
    </div>
  );
}

function PlanRadio({
  active,
  onClick,
  label,
  note,
  recommended,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  note: string;
  recommended?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`relative text-left p-4 border transition-colors ${
        active
          ? "border-pharma-burgundy bg-pharma-burgundy/5"
          : "border-pharma-line hover:border-pharma-ink-soft"
      }`}
    >
      {recommended && (
        <span className="absolute -top-2 left-3 bg-pharma-burgundy text-white font-jost text-[9px] tracking-wider px-2 py-0.5">
          おすすめ
        </span>
      )}
      <span className="flex items-center gap-2">
        <span
          className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
            active ? "border-pharma-burgundy" : "border-pharma-ink-soft"
          }`}
        >
          {active && (
            <span className="w-1.5 h-1.5 rounded-full bg-pharma-burgundy" />
          )}
        </span>
        <span className="font-serif-jp text-sm">{label}</span>
      </span>
      <span className="block font-sans-jp text-[11px] text-pharma-ink-soft mt-1 pl-[22px]">
        {note}
      </span>
    </button>
  );
}

function Check() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#8B2635" strokeWidth="1.5" aria-hidden>
      <path d="M5 12l4 4L19 6" />
    </svg>
  );
}
