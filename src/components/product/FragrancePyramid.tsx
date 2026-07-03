import { FragranceNotes } from "@/data/products";

export default function FragrancePyramid({
  fragrance,
  accent = "#8B2635",
}: {
  fragrance: FragranceNotes;
  accent?: string;
}) {
  const layers = [
    { label: "TOP", jp: "トップ", notes: fragrance.top },
    { label: "MIDDLE", jp: "ミドル", notes: fragrance.middle },
    { label: "LAST", jp: "ラスト", notes: fragrance.last },
  ];

  return (
    <div>
      <p className="font-serif-jp text-lg mb-1">{fragrance.name}</p>
      <div className="grid md:grid-cols-[200px_1fr] gap-8 mt-6 items-center">
        {/* SVG pyramid */}
        <svg viewBox="0 0 200 170" className="w-full max-w-[200px] mx-auto md:mx-0" aria-hidden>
          {/* Top */}
          <polygon points="100,10 128,58 72,58" fill="none" stroke={accent} strokeWidth="1" />
          {/* Middle */}
          <polygon points="72,64 128,64 156,112 44,112" fill="none" stroke={accent} strokeWidth="1" opacity="0.75" />
          {/* Last */}
          <polygon points="44,118 156,118 184,166 16,166" fill="none" stroke={accent} strokeWidth="1" opacity="0.5" />
          <text x="100" y="46" textAnchor="middle" className="font-jost" fontSize="8" letterSpacing="2" fill={accent}>
            TOP
          </text>
          <text x="100" y="94" textAnchor="middle" className="font-jost" fontSize="8" letterSpacing="2" fill={accent}>
            MIDDLE
          </text>
          <text x="100" y="147" textAnchor="middle" className="font-jost" fontSize="8" letterSpacing="2" fill={accent}>
            LAST
          </text>
        </svg>

        {/* Notes list */}
        <div className="space-y-4">
          {layers.map((l) => (
            <div key={l.label} className="border-b border-pharma-line pb-3">
              <p className="font-jost text-[10px] tracking-[0.2em] uppercase text-pharma-ink-soft">
                {l.label}
                <span className="font-sans-jp ml-2 tracking-normal normal-case">
                  / {l.jp}ノート
                </span>
              </p>
              <p className="font-sans-jp text-sm mt-1.5">{l.notes.join("・")}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
