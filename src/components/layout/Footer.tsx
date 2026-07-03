import Link from "next/link";

const LINK_COLS = [
  {
    heading: "PRODUCTS",
    links: [
      { label: "商品一覧", href: "/collections/hair-mask" },
      { label: "DAILY CARE", href: "/collections/hair-mask?category=daily" },
      { label: "PREMIUM CARE", href: "/collections/hair-mask?category=premium" },
    ],
  },
  {
    heading: "ABOUT",
    links: [
      { label: "ブランドについて", href: "/#brand-story" },
      { label: "定期購入について", href: "/subscription" },
      { label: "よくある質問", href: "/subscription#faq" },
    ],
  },
  {
    heading: "SUPPORT",
    links: [
      { label: "お問い合わせ", href: "#" },
      { label: "配送・返品について", href: "#" },
      { label: "特定商取引法に基づく表記", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-pharma-cream border-t border-pharma-line mt-24">
      <div className="max-w-content mx-auto px-5 md:px-8 py-16 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <p className="font-cormorant text-2xl tracking-brand">
            PHARMA <span className="text-pharma-burgundy">21</span>
          </p>
          <p className="font-serif-jp text-sm text-pharma-ink-soft mt-4 leading-relaxed">
            薬剤師が研究・開発した
            <br />
            ヘアケアブランド
          </p>
          <div className="flex items-center gap-4 mt-6">
            <a href="#" aria-label="Instagram" className="text-pharma-ink-soft hover:text-pharma-ink">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
              </svg>
            </a>
            <a href="#" aria-label="TikTok" className="text-pharma-ink-soft hover:text-pharma-ink">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                <path d="M14 4v9.5a3.5 3.5 0 1 1-3.5-3.5" />
                <path d="M14 4c.3 2.2 1.8 3.8 4 4" />
              </svg>
            </a>
          </div>
        </div>

        {LINK_COLS.map((col) => (
          <div key={col.heading}>
            <p className="font-jost text-[11px] tracking-[0.2em] uppercase text-pharma-ink mb-4">
              {col.heading}
            </p>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    className="font-sans-jp text-[13px] text-pharma-ink-soft hover:text-pharma-ink transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-pharma-line">
        <div className="max-w-content mx-auto px-5 md:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="font-jost text-[10px] tracking-[0.15em] text-pharma-ink-soft">
            © 2025 PHARMA 21 / メディコス製薬株式会社
          </p>
          <p className="font-jost text-[10px] tracking-[0.15em] text-pharma-ink-soft">
            SCIENTIFIC HAIR CARE, SCALP FIRST.
          </p>
        </div>
      </div>
    </footer>
  );
}
