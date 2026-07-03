"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

const intervalLabel: Record<string, string> = {
  "1month": "1ヶ月ごと",
  "2month": "2ヶ月ごと",
  "3month": "3ヶ月ごと",
};

export default function CartDrawer() {
  const { items, isOpen, closeCart, subtotal, updateQuantity, removeItem } =
    useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 bg-pharma-ink/30 z-[60]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed top-0 right-0 h-full w-full max-w-md bg-pharma-cream z-[70] flex flex-col shadow-xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
            role="dialog"
            aria-label="カート"
          >
            <div className="flex items-center justify-between px-6 h-16 border-b border-pharma-line">
              <h2 className="font-jost tracking-[0.2em] text-sm uppercase">
                Cart
              </h2>
              <button onClick={closeCart} aria-label="閉じる" className="p-1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 text-pharma-ink-soft">
                <p className="font-sans-jp text-sm">カートは空です</p>
                <button
                  onClick={closeCart}
                  className="font-jost text-[11px] tracking-[0.15em] uppercase underline underline-offset-4"
                >
                  買い物を続ける
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-5">
                  {items.map((item, i) => (
                    <div key={`${item.handle}-${i}`} className="flex gap-4">
                      <div className="relative w-20 h-20 shrink-0 bg-white border border-pharma-line overflow-hidden">
                        <Image src={item.image} alt={item.title} fill sizes="80px" className="object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-serif-jp text-sm leading-snug">{item.title}</p>
                        <p className="font-jost text-[10px] tracking-wider text-pharma-ink-soft mt-0.5">
                          {item.sellingPlan === "subscription"
                            ? `定期購入・${item.interval ? intervalLabel[item.interval] : ""}`
                            : "通常購入"}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-pharma-line">
                            <button
                              className="w-7 h-7 text-pharma-ink-soft"
                              aria-label="減らす"
                              onClick={() => updateQuantity(i, item.quantity - 1)}
                            >
                              −
                            </button>
                            <span className="w-7 text-center font-jost text-xs">{item.quantity}</span>
                            <button
                              className="w-7 h-7 text-pharma-ink-soft"
                              aria-label="増やす"
                              onClick={() => updateQuantity(i, item.quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                          <span className="font-jost text-sm">
                            {(item.unitPrice * item.quantity).toLocaleString("ja-JP")}円
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(i)}
                        aria-label="削除"
                        className="self-start text-pharma-ink-soft hover:text-pharma-burgundy"
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                          <path d="M6 6l12 12M18 6L6 18" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>

                <div className="border-t border-pharma-line px-6 py-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-sans-jp text-sm text-pharma-ink-soft">小計（税込）</span>
                    <span className="font-jost text-lg">{subtotal.toLocaleString("ja-JP")}円</span>
                  </div>
                  <button className="w-full bg-pharma-ink text-pharma-cream font-jost tracking-[0.15em] uppercase text-xs py-4 hover:bg-black transition-colors">
                    レジに進む
                  </button>
                  <p className="text-center font-sans-jp text-[11px] text-pharma-ink-soft">
                    ※ これはモックです。決済は Shopify 連携時に実装されます。
                  </p>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
