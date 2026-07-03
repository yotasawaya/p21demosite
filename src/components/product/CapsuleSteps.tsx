const STEPS = [
  {
    n: "01",
    title: "カプセルに美容成分を内包",
    body: "ダメージ補修のピンクカプセルと、ツヤケアのゴールドカプセルに美容成分を封入。",
  },
  {
    n: "02",
    title: "水分に反応してほぐれる",
    body: "髪の水分に反応してカプセルがやわらかくほぐれ、成分を放出します。",
  },
  {
    n: "03",
    title: "美容成分が髪全体へ浸透",
    body: "ほぐれた美容成分が毛髪のすみずみへ行きわたり、補修とツヤを与えます。",
  },
];

function CapsuleGraphic({
  variant,
  index,
}: {
  variant: "dark" | "light";
  index: number;
}) {
  const stroke = variant === "dark" ? "#FAFAF8" : "#1A1A1A";
  const pink = "#D4A5A5";
  const gold = "#C9A84C";
  return (
    <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden>
      <circle cx="36" cy="36" r="26" stroke={stroke} strokeWidth="1" opacity="0.35" />
      {index === 0 && (
        <>
          <ellipse cx="30" cy="34" rx="10" ry="7" stroke={pink} strokeWidth="1" transform="rotate(-25 30 34)" />
          <ellipse cx="43" cy="40" rx="10" ry="7" stroke={gold} strokeWidth="1" transform="rotate(-25 43 40)" />
        </>
      )}
      {index === 1 && (
        <>
          <path d="M22 36c4-4 10-4 14 0s10 4 14 0" stroke={pink} strokeWidth="1" />
          <path d="M22 44c4-4 10-4 14 0s10 4 14 0" stroke={gold} strokeWidth="1" />
          <circle cx="26" cy="28" r="1.5" stroke={pink} strokeWidth="1" />
          <circle cx="46" cy="28" r="1.5" stroke={gold} strokeWidth="1" />
        </>
      )}
      {index === 2 && (
        <>
          <path d="M36 20v32M24 26l24 20M48 26L24 46" stroke={stroke} strokeWidth="1" opacity="0.5" />
          <circle cx="36" cy="36" r="4" stroke={gold} strokeWidth="1" />
          <circle cx="24" cy="26" r="1.4" fill={pink} />
          <circle cx="48" cy="46" r="1.4" fill={gold} />
        </>
      )}
    </svg>
  );
}

export default function CapsuleSteps({
  variant = "dark",
}: {
  variant?: "dark" | "light";
}) {
  const text = variant === "dark" ? "text-pharma-cream" : "text-pharma-ink";
  const sub = variant === "dark" ? "text-pharma-cream/60" : "text-pharma-ink-soft";
  const line = variant === "dark" ? "bg-pharma-cream/20" : "bg-pharma-line";

  return (
    <div className="grid md:grid-cols-3 gap-8 md:gap-6">
      {STEPS.map((s, i) => (
        <div key={s.n} className="relative flex flex-col items-center text-center">
          {i < STEPS.length - 1 && (
            <span
              className={`hidden md:block absolute top-9 left-[calc(50%+40px)] right-[-40%] h-px ${line}`}
            />
          )}
          <div className="relative mb-5">
            <CapsuleGraphic variant={variant} index={i} />
            <span
              className={`absolute -top-1 -left-1 font-jost text-[11px] tracking-widest ${sub}`}
            >
              {s.n}
            </span>
          </div>
          <h4 className={`font-serif-jp text-base ${text}`}>{s.title}</h4>
          <p className={`font-sans-jp text-[13px] leading-relaxed mt-2 max-w-[240px] ${sub}`}>
            {s.body}
          </p>
        </div>
      ))}
    </div>
  );
}
