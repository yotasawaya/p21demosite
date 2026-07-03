"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { useCallback, useMemo } from "react";
import FilterBar, { SortKey } from "./FilterBar";
import ProductCard from "./ProductCard";
import { Product, CategoryId, ConcernId } from "@/data/products";

const CATEGORY_VALUES: (CategoryId | "all")[] = ["all", "daily", "premium"];
const SORT_VALUES: SortKey[] = ["recommended", "price-asc", "price-desc"];

export default function CollectionView({ products }: { products: Product[] }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const category = (CATEGORY_VALUES.includes(
    params.get("category") as CategoryId | "all"
  )
    ? params.get("category")
    : "all") as CategoryId | "all";

  const concern = (params.get("concern") ?? "all") as ConcernId | "all";
  const sort = (SORT_VALUES.includes(params.get("sort") as SortKey)
    ? params.get("sort")
    : "recommended") as SortKey;

  const update = useCallback(
    (key: string, value: string) => {
      const next = new URLSearchParams(params.toString());
      if (value === "all" || value === "recommended") next.delete(key);
      else next.set(key, value);
      const qs = next.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [params, pathname, router]
  );

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const okCat = category === "all" || p.metafields.categoryId === category;
      const okConcern =
        concern === "all" || p.metafields.concerns.includes(concern);
      return okCat && okConcern;
    });
    if (sort === "price-asc")
      list = [...list].sort(
        (a, b) =>
          a.priceRange.minVariantPrice.amount -
          b.priceRange.minVariantPrice.amount
      );
    if (sort === "price-desc")
      list = [...list].sort(
        (a, b) =>
          b.priceRange.minVariantPrice.amount -
          a.priceRange.minVariantPrice.amount
      );
    return list;
  }, [products, category, concern, sort]);

  const dailyCount = filtered.filter(
    (p) => p.metafields.categoryId === "daily"
  ).length;

  return (
    <>
      <FilterBar
        category={category}
        concern={concern}
        sort={sort}
        onCategory={(v) => update("category", v)}
        onConcern={(v) => update("concern", v)}
        onSort={(v) => update("sort", v)}
      />

      <div className="max-w-content mx-auto px-5 md:px-8 py-12 md:py-16">
        <p className="font-jost text-[11px] tracking-[0.15em] uppercase text-pharma-ink-soft mb-8">
          {filtered.length} Products
        </p>

        {filtered.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-sans-jp text-sm text-pharma-ink-soft">
              条件に合う商品が見つかりませんでした。フィルターを変更してお試しください。
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {filtered.map((p, i) => (
              <div key={p.handle} className="contents">
                <ProductCard product={p} />
                {/* DAILY 2商品の後に PREMIUM 解説インフォBOXを挿入 */}
                {category === "all" &&
                  concern === "all" &&
                  i === dailyCount - 1 &&
                  dailyCount > 0 && (
                    <div className="md:col-span-2 my-2 bg-pharma-ink text-pharma-cream p-8 md:p-10 grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-gold">
                          About Premium Care
                        </p>
                        <h3 className="font-serif-jp font-light text-xl md:text-2xl mt-3">
                          製薬基準の、集中補修へ。
                        </h3>
                      </div>
                      <ul className="space-y-3 self-center">
                        <li className="font-sans-jp text-[13px] text-pharma-cream/80 leading-relaxed">
                          — 製薬基準の美容カプセル処方（Wアプローチ美容カプセル）で補修とツヤを両立。
                        </li>
                        <li className="font-sans-jp text-[13px] text-pharma-cream/80 leading-relaxed">
                          — サロン系高機能処方で、乾燥・ハリコシ不足など根深い悩みへ。
                        </li>
                      </ul>
                    </div>
                  )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
