"use client";

import * as Tabs from "@radix-ui/react-tabs";
import { Product } from "@/data/products";
import IngredientIcon from "@/components/ui/IngredientIcon";
import FragrancePyramid from "./FragrancePyramid";
import CapsuleSteps from "./CapsuleSteps";

const TAB_TRIGGER =
  "font-jost text-[12px] tracking-[0.14em] uppercase pb-3 border-b-2 border-transparent text-pharma-ink-soft data-[state=active]:text-pharma-ink data-[state=active]:border-pharma-burgundy transition-colors";

const USAGE_STEPS = [
  {
    n: "01",
    title: "洗髪後、水気をきる",
    body: "シャンプー後、髪の水気を軽く絞ってからお使いください。",
  },
  {
    n: "02",
    title: "毛先を中心に塗布",
    body: "適量（ショート〜ミディアムで さくらんぼ1〜2個分）を毛先中心になじませ、3〜5分置きます。",
  },
  {
    n: "03",
    title: "しっかりすすぐ",
    body: "ぬめりがなくなるまで十分に洗い流してください。",
  },
];

// 成分タブ用の簡易一覧（※印つき）
const INGREDIENT_TABLE: Record<string, { name: string; role: string }[]> = {
  "extra-repair-hair-mask": [
    { name: "加水分解ケラチン ※", role: "毛髪補修（羊毛・カシミヤヤギ由来）" },
    { name: "セラミドNP・AP・EOP ※", role: "毛髪保護・保湿" },
    { name: "ポリクオタニウム-51", role: "キューティクルケア" },
  ],
  "silky-gloss-repair-hair-mask": [
    { name: "スクワラン ※", role: "毛髪保護・ツヤ付与" },
    { name: "シロキクラゲ多糖体 ※", role: "保湿・湿気ケア" },
    { name: "アルガン／ホホバ種子油 ※", role: "植物オイルによる保湿" },
  ],
  "moist-repair-hair-mask": [
    { name: "ツバキ種子油（カプセル化）※", role: "保湿・うるおい閉じ込め" },
    { name: "加水分解ヒアルロン酸 ※", role: "保湿" },
    { name: "ローヤルゼリーエキス ※", role: "毛髪コンディショニング" },
  ],
  "luxurious-hair-mask": [
    { name: "セイヨウショウロエキス ※", role: "ブラックトリュフ由来・保湿" },
    { name: "オタネニンジン根エキス ※", role: "ハリ・コシサポート" },
    { name: "レイシ（マンネンタケ）エキス ※", role: "毛髪コンディショニング" },
  ],
};

export default function ProductTabs({ product }: { product: Product }) {
  const m = product.metafields;
  const accent = m.isPremium ? m.themeColor : "#8B2635";
  const table = INGREDIENT_TABLE[product.handle] ?? [];

  return (
    <Tabs.Root defaultValue="feature" className="w-full">
      <Tabs.List className="flex gap-8 border-b border-pharma-line mb-10 overflow-x-auto no-scrollbar">
        <Tabs.Trigger value="feature" className={TAB_TRIGGER}>
          特長
        </Tabs.Trigger>
        <Tabs.Trigger value="ingredients" className={TAB_TRIGGER}>
          成分
        </Tabs.Trigger>
        <Tabs.Trigger value="usage" className={TAB_TRIGGER}>
          使い方
        </Tabs.Trigger>
        <Tabs.Trigger value="fragrance" className={TAB_TRIGGER}>
          香り
        </Tabs.Trigger>
      </Tabs.List>

      {/* 特長 */}
      <Tabs.Content value="feature" className="focus:outline-none">
        <div className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
          {m.ingredientHighlights.map((h) => (
            <div key={h.name} className="flex gap-4">
              <span
                className="shrink-0 mt-0.5"
                style={{ color: m.isPremium ? m.themeColor : "#8B2635" }}
              >
                <IngredientIcon name={h.icon} size={34} />
              </span>
              <div>
                <h4 className="font-serif-jp text-base">{h.name}</h4>
                <p className="font-sans-jp text-[13px] text-pharma-ink-soft mt-1.5 leading-relaxed">
                  {h.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {m.isPremium && (
          <div className="mt-14 pt-12 border-t border-pharma-line">
            <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft text-center mb-2">
              Premium Care
            </p>
            <h3 className="font-serif-jp font-light text-xl text-center mb-10">
              Wアプローチ美容カプセル
            </h3>
            <CapsuleSteps variant="light" />
          </div>
        )}
      </Tabs.Content>

      {/* 成分 */}
      <Tabs.Content value="ingredients" className="focus:outline-none">
        <table className="w-full border-collapse">
          <thead>
            <tr className="border-b border-pharma-ink">
              <th className="text-left font-jost text-[11px] tracking-[0.12em] uppercase py-3 w-1/2">
                主要成分
              </th>
              <th className="text-left font-jost text-[11px] tracking-[0.12em] uppercase py-3">
                役割
              </th>
            </tr>
          </thead>
          <tbody>
            {table.map((row) => (
              <tr key={row.name} className="border-b border-pharma-line">
                <td className="font-sans-jp text-sm py-4 pr-4">{row.name}</td>
                <td className="font-sans-jp text-sm py-4 text-pharma-ink-soft">
                  {row.role}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="font-sans-jp text-[11px] text-pharma-ink-soft mt-4">
          ※ 保湿成分／毛髪保護・補修成分。全成分は商品パッケージをご確認ください。
        </p>
      </Tabs.Content>

      {/* 使い方 */}
      <Tabs.Content value="usage" className="focus:outline-none">
        <div className="grid md:grid-cols-3 gap-8">
          {USAGE_STEPS.map((s) => (
            <div key={s.n}>
              <span
                className="font-cormorant text-3xl"
                style={{ color: accent }}
              >
                {s.n}
              </span>
              <h4 className="font-serif-jp text-base mt-2">{s.title}</h4>
              <p className="font-sans-jp text-[13px] text-pharma-ink-soft mt-2 leading-relaxed">
                {s.body}
              </p>
            </div>
          ))}
        </div>
        <p className="font-sans-jp text-[12px] text-pharma-ink-soft mt-8 bg-pharma-cream border border-pharma-line px-4 py-3">
          使用量の目安：さくらんぼ1〜2個分／放置時間：3〜5分
        </p>
      </Tabs.Content>

      {/* 香り */}
      <Tabs.Content value="fragrance" className="focus:outline-none">
        <FragrancePyramid fragrance={m.fragrance} accent={accent} />
        {m.technologies.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {m.technologies.map((t) => (
              <span
                key={t}
                className="font-sans-jp text-[11px] text-pharma-ink-soft border border-pharma-line px-3 py-1.5"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </Tabs.Content>
    </Tabs.Root>
  );
}
