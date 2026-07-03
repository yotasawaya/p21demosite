import { CategoryId } from "@/data/products";

export function CategoryBadge({
  categoryId,
  className = "",
}: {
  categoryId: CategoryId;
  className?: string;
}) {
  const isPremium = categoryId === "premium";
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-jost text-[10px] tracking-[0.2em] uppercase px-3 py-1.5 border ${
        isPremium
          ? "border-pharma-gold text-pharma-gold bg-pharma-ink"
          : "border-pharma-pink-accent text-pharma-ink bg-pharma-pink/40"
      } ${className}`}
    >
      {isPremium && (
        <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden>
          <path
            d="M6 1l1.5 3 3.3.4-2.4 2.3.6 3.3L6 8.7 2.9 10.3l.6-3.3L1.1 4.7l3.3-.4L6 1z"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {isPremium ? "PREMIUM CARE" : "DAILY CARE"}
    </span>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center font-sans-jp text-[11px] text-pharma-ink-soft border border-pharma-line rounded-full px-3 py-1">
      #{children}
    </span>
  );
}
