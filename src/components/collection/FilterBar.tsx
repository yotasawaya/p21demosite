"use client";

import { CATEGORIES, CONCERNS, CategoryId, ConcernId } from "@/data/products";

export type SortKey = "recommended" | "price-asc" | "price-desc";

const CONCERN_FILTERS: (ConcernId | "all")[] = [
  "all",
  "split-ends",
  "frizz",
  "dryness",
  "volume",
];

interface Props {
  category: CategoryId | "all";
  concern: ConcernId | "all";
  sort: SortKey;
  onCategory: (v: CategoryId | "all") => void;
  onConcern: (v: ConcernId | "all") => void;
  onSort: (v: SortKey) => void;
}

function Pill({
  active,
  children,
  onClick,
}: {
  active: boolean;
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`font-jost text-[11px] tracking-[0.12em] uppercase px-4 py-2 border transition-colors ${
        active
          ? "bg-pharma-ink text-pharma-cream border-pharma-ink"
          : "bg-transparent text-pharma-ink-soft border-pharma-line hover:border-pharma-ink"
      }`}
    >
      {children}
    </button>
  );
}

export default function FilterBar({
  category,
  concern,
  sort,
  onCategory,
  onConcern,
  onSort,
}: Props) {
  return (
    <div className="sticky top-16 md:top-20 z-30 bg-pharma-cream/90 backdrop-blur-md border-y border-pharma-line">
      <div className="max-w-content mx-auto px-5 md:px-8 py-4 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-8">
        {/* Category */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-jost text-[10px] tracking-[0.15em] uppercase text-pharma-ink-soft mr-1">
            Category
          </span>
          <Pill active={category === "all"} onClick={() => onCategory("all")}>
            All
          </Pill>
          {CATEGORIES.map((c) => (
            <Pill
              key={c.id}
              active={category === c.id}
              onClick={() => onCategory(c.id)}
            >
              {c.label}
            </Pill>
          ))}
        </div>

        {/* Concern */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-jost text-[10px] tracking-[0.15em] uppercase text-pharma-ink-soft mr-1">
            Concern
          </span>
          {CONCERN_FILTERS.map((c) => (
            <Pill
              key={c}
              active={concern === c}
              onClick={() => onConcern(c)}
            >
              {c === "all"
                ? "全て"
                : CONCERNS.find((x) => x.id === c)?.label ?? c}
            </Pill>
          ))}
        </div>

        {/* Sort */}
        <div className="lg:ml-auto flex items-center gap-2">
          <span className="font-jost text-[10px] tracking-[0.15em] uppercase text-pharma-ink-soft">
            Sort
          </span>
          <select
            value={sort}
            onChange={(e) => onSort(e.target.value as SortKey)}
            className="font-sans-jp text-[12px] bg-transparent border border-pharma-line px-3 py-2 focus:outline-none focus:border-pharma-ink"
            aria-label="並び替え"
          >
            <option value="recommended">おすすめ順</option>
            <option value="price-asc">価格の安い順</option>
            <option value="price-desc">価格の高い順</option>
          </select>
        </div>
      </div>
    </div>
  );
}
