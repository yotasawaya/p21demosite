/**
 * PHARMA 21 — 商品データ
 *
 * Shopify Storefront API の `Product` 型に近い構造で定義している。
 * 将来的に `getProduct(handle)` / `getAllProducts()` を
 * Storefront API のフェッチに差し替えれば、UI 側はほぼ無改修で移行できる。
 *
 * - Shopify コア相当: id / handle / title / description / tags / images / variants / priceRange
 * - ブランド固有のマーケティング情報は `metafields` にまとめている
 *   (Shopify では metafields として保存する想定)
 */

export type CategoryId = "daily" | "premium";

export type ConcernId =
  | "split-ends" // 枝毛・切れ毛
  | "frizz" // うねり・広がり
  | "dryness" // 乾燥・バサつき
  | "volume" // ハリ・コシ不足
  | "color-damage" // カラーダメージ
  | "gloss"; // ツヤがない

export type IngredientIconName =
  | "repair"
  | "moisture"
  | "heat"
  | "color"
  | "silk"
  | "humidity"
  | "plant"
  | "capsule"
  | "camellia"
  | "truffle"
  | "bounce";

export interface Money {
  /** 税込金額 (円) */
  amount: number;
  currencyCode: "JPY";
}

export interface ProductImage {
  url: string;
  altText: string;
}

/** Shopify の ProductVariant 相当 (定期 / 通常 を variant として表現) */
export interface ProductVariant {
  id: string;
  title: "通常購入" | "定期購入";
  sellingPlan: "one-time" | "subscription";
  price: Money;
  /** 定期時の割引前価格 (通常価格) */
  compareAtPrice?: Money;
}

export interface IngredientHighlight {
  name: string;
  description: string;
  icon: IngredientIconName;
}

export interface FragranceNotes {
  name: string;
  top: string[];
  middle: string[];
  last: string[];
}

/** ブランド固有情報 (Shopify では metafields 想定) */
export interface ProductMetafields {
  categoryId: CategoryId;
  categoryLabel: "DAILY CARE" | "PREMIUM CARE";
  isPremium: boolean;
  nameEn: string;
  volume: string;
  catchCopy: string;
  subCopy: string;
  concerns: ConcernId[];
  featureTags: string[];
  featureTexts: string[];
  ingredientHighlights: IngredientHighlight[];
  fragrance: FragranceNotes;
  technologies: string[];
  themeColor: string; // 商品を象徴するカラー
  placeholderBg: string; // プレースホルダー背景色 (hex, # なし)
  manufacturer: string;
}

export interface Product {
  id: string;
  handle: string;
  title: string;
  description: string;
  tags: string[];
  images: ProductImage[];
  variants: ProductVariant[];
  priceRange: { minVariantPrice: Money; maxVariantPrice: Money };
  metafields: ProductMetafields;
}

/* ------------------------------------------------------------------ */
/* Placeholder image helper                                            */
/* ------------------------------------------------------------------ */

function img(bg: string, label: string, alt: string): ProductImage {
  const text = encodeURIComponent(label);
  return {
    url: `https://placehold.co/800x800/${bg}/4a4a4a?text=${text}`,
    altText: alt,
  };
}

function gallery(bg: string, name: string): ProductImage[] {
  return [
    img(bg, "PHARMA+21", `${name} 商品パッケージ`),
    img(bg, "TEXTURE", `${name} テクスチャー`),
    img(bg, "USAGE", `${name} 使用イメージ`),
    img(bg, "INGREDIENTS", `${name} 成分イメージ`),
    img(bg, "DETAIL", `${name} ディテール`),
  ];
}

const YEN = (amount: number): Money => ({ amount, currencyCode: "JPY" });

function variants(
  handle: string,
  regular: number,
  subscription: number
): ProductVariant[] {
  return [
    {
      id: `${handle}--onetime`,
      title: "通常購入",
      sellingPlan: "one-time",
      price: YEN(regular),
    },
    {
      id: `${handle}--subscription`,
      title: "定期購入",
      sellingPlan: "subscription",
      price: YEN(subscription),
      compareAtPrice: YEN(regular),
    },
  ];
}

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

const products: Product[] = [
  {
    id: "gid://pharma21/Product/1",
    handle: "extra-repair-hair-mask",
    title: "エクストラリペアヘアマスク",
    description:
      "加水分解ケラチン（羊毛由来・カシミヤヤギ由来の3種）配合。カラー・パーマ・ブリーチや熱によるダメージを補修し、毛先までなめらかでまとまりのある髪へ。",
    tags: ["ハイダメージ補修", "ブリーチ毛ケア", "熱ダメージケア"],
    images: gallery("F5E0E0", "エクストラリペアヘアマスク"),
    variants: variants("extra-repair-hair-mask", 3300, 2640),
    priceRange: { minVariantPrice: YEN(2640), maxVariantPrice: YEN(3300) },
    metafields: {
      categoryId: "daily",
      categoryLabel: "DAILY CARE",
      isPremium: false,
      nameEn: "EXTRA REPAIR HAIR MASK",
      volume: "230g",
      catchCopy: "毛先まで“するん”となめらかな髪へ",
      subCopy: "蓄積ダメージを集中補修",
      concerns: ["split-ends", "color-damage"],
      featureTags: ["ハイダメージ補修", "ブリーチ毛ケア", "熱ダメージケア"],
      featureTexts: [
        "加水分解ケラチン（羊毛由来・カシミヤヤギ由来の3種）配合。カラー・パーマ・ブリーチや熱によるダメージを補修し、毛先までなめらかでまとまりのある髪へ。",
        "ナノカプセル化セラミド（セラミドNP・AP・EOP）とポリクオタニウム-51配合。キューティクルを整えながら毛先まで潤いを届けます。",
      ],
      ingredientHighlights: [
        {
          name: "加水分解ケラチン配合",
          description:
            "羊毛由来・カシミヤヤギ由来の3種のケラチンでダメージを集中補修",
          icon: "repair",
        },
        {
          name: "ナノカプセル化セラミド配合",
          description: "毛髪内部までうるおいを届け、乾燥・バサつきをケア",
          icon: "moisture",
        },
        {
          name: "熱ダメージケア",
          description: "ドライヤー・アイロンによる熱ダメージをケア",
          icon: "heat",
        },
        {
          name: "カラー・パーマ・ブリーチケア",
          description: "蓄積したダメージを集中補修",
          icon: "color",
        },
      ],
      fragrance: {
        name: "華やかに広がるローズとウードの香り",
        top: ["ローズ", "ベルガモット"],
        middle: ["ウード", "クローブ", "バニラ", "プラリネ"],
        last: ["サンダルウッド", "ムスク", "アンバー"],
      },
      technologies: [
        "Aromalastx® 持続フレグランステクノロジー",
        "Emorilassante® リラクシングアロマテクノロジー",
      ],
      themeColor: "#F0D5D5",
      placeholderBg: "F5E0E0",
      manufacturer: "メディコス製薬株式会社",
    },
  },
  {
    id: "gid://pharma21/Product/2",
    handle: "silky-gloss-repair-hair-mask",
    title: "シルキーグロスリペアヘアマスク",
    description:
      "スクワラン、アミノ酸、シロキクラゲ多糖体配合。髪にうるおいを与えながら、軽やかで指通りの良いさらツヤ髪へ。",
    tags: ["うねりケア", "シルク質感", "湿気対策"],
    images: gallery("F5E5E0", "シルキーグロスリペアヘアマスク"),
    variants: variants("silky-gloss-repair-hair-mask", 3300, 2640),
    priceRange: { minVariantPrice: YEN(2640), maxVariantPrice: YEN(3300) },
    metafields: {
      categoryId: "daily",
      categoryLabel: "DAILY CARE",
      isPremium: false,
      nameEn: "SILKY GLOSS REPAIR HAIR MASK",
      volume: "230g",
      catchCopy: "まとまるシルク髪へ",
      subCopy: "湿気に負けない補修ケア",
      concerns: ["frizz", "gloss"],
      featureTags: ["うねりケア", "シルク質感", "湿気対策"],
      featureTexts: [
        "スクワラン、アミノ酸、シロキクラゲ多糖体配合。髪にうるおいを与えながら、軽やかで指通りの良いさらツヤ髪へ。",
        "シルキーリペア処方でベタつきなく、自然なツヤ感を実現。",
      ],
      ingredientHighlights: [
        {
          name: "シルキーリペア処方",
          description:
            "スクワランと毛髪保護成分でさらツヤ髪へ。ベタつきなし",
          icon: "silk",
        },
        {
          name: "うねり・湿気ケア",
          description:
            "アミノ酸リポソームとシロキクラゲ多糖体で広がりやうねりをケア",
          icon: "humidity",
        },
        {
          name: "植物オイル4種配合",
          description: "アルガン・ホホバ・ワサビノキ・メドウフォーム種子油",
          icon: "plant",
        },
      ],
      fragrance: {
        name: "軽やかに華やぐシトラスフローラルウッディの香り",
        top: ["ベルガモット", "レモン", "マンダリン"],
        middle: ["ローズ", "ミュゲ", "オスマンサス"],
        last: ["ムスク", "シダーウッド", "パチュリ"],
      },
      technologies: [],
      themeColor: "#E8A89C",
      placeholderBg: "F5E5E0",
      manufacturer: "メディコス製薬株式会社",
    },
  },
  {
    id: "gid://pharma21/Product/3",
    handle: "moist-repair-hair-mask",
    title: "モイストリペアヘアマスク",
    description:
      "カプセル化ツバキオイルと美容カプセル処方を採用。髪にうるおいを与えながら、しっとりなめらかでツヤのある髪へ。",
    tags: ["保湿補修", "うるおい持続ケア", "バサつきケア"],
    images: gallery("F5E8EA", "モイストリペアヘアマスク"),
    variants: variants("moist-repair-hair-mask", 4400, 3520),
    priceRange: { minVariantPrice: YEN(3520), maxVariantPrice: YEN(4400) },
    metafields: {
      categoryId: "premium",
      categoryLabel: "PREMIUM CARE",
      isPremium: true,
      nameEn: "MOIST REPAIR HAIR MASK",
      volume: "230g",
      catchCopy: "しっとりうるおう髪へ",
      subCopy: "乾燥ダメージを、濃密うるおい補修",
      concerns: ["dryness", "frizz"],
      featureTags: ["保湿補修", "うるおい持続ケア", "バサつきケア"],
      featureTexts: [
        "カプセル化ツバキオイルと美容カプセル処方を採用。髪にうるおいを与えながら、しっとりなめらかでツヤのある髪へ。",
        "Wアプローチ美容カプセル（ピンクカプセル×ゴールドカプセル）が毛髪内部に浸透。",
      ],
      ingredientHighlights: [
        {
          name: "Wアプローチ美容カプセル",
          description:
            "ピンクカプセル（ダメージ補修）×ゴールドカプセル（ツヤケア）が髪全体に浸透",
          icon: "capsule",
        },
        {
          name: "カプセル化ツバキオイル配合",
          description:
            "毛髪内部にうるおいを閉じ込め、しっとりまとまる髪へ",
          icon: "camellia",
        },
        {
          name: "高機能保湿リペア処方",
          description:
            "トレハロース・ローヤルゼリーエキス・加水分解ヒアルロン酸配合",
          icon: "moisture",
        },
      ],
      fragrance: {
        name: "豊かに香る桜のフレグランス",
        top: ["マンダリン", "ベルガモット", "アプリコット", "スズラン"],
        middle: ["サクラ", "ジャスミン", "シュンラン"],
        last: ["ムスク", "アンバー"],
      },
      technologies: [
        "Aromalastx® 持続フレグランステクノロジー",
        "Emorilassante® リラクシングアロマテクノロジー",
      ],
      themeColor: "#8B2635",
      placeholderBg: "F5E8EA",
      manufacturer: "メディコス製薬株式会社",
    },
  },
  {
    id: "gid://pharma21/Product/4",
    handle: "luxurious-hair-mask",
    title: "ラグジュリアスヘアマスク",
    description:
      "カプセル化ブラックトリュフ成分とエッセンスカプセルを配合。しなやかなハリ・コシと毛先までまとまる上質なツヤ髪へ。",
    tags: ["ハリ・コシケア", "ラグジュアリー", "艶髪"],
    images: gallery("E5EAF0", "ラグジュリアスヘアマスク"),
    variants: variants("luxurious-hair-mask", 4400, 3520),
    priceRange: { minVariantPrice: YEN(3520), maxVariantPrice: YEN(4400) },
    metafields: {
      categoryId: "premium",
      categoryLabel: "PREMIUM CARE",
      isPremium: true,
      nameEn: "LUXURIOUS REPAIR HAIR MASK",
      volume: "230g",
      catchCopy: "ハリ・コシのある艶髪へ",
      subCopy: "美容液成分が髪に潤いを与え、上質な質感に",
      concerns: ["volume", "gloss"],
      featureTags: ["ハリ・コシケア", "ラグジュアリー", "艶髪"],
      featureTexts: [
        "カプセル化ブラックトリュフ成分とエッセンスカプセルを配合。しなやかなハリ・コシと毛先までまとまる上質なツヤ髪へ。",
        "ラグジュアリーナノ美容液処方で厳選されたハリ・コシサポート成分を贅沢に配合。",
      ],
      ingredientHighlights: [
        {
          name: "カプセル化ブラックトリュフ成分配合",
          description: "希少なトリュフエキスが髪にうるおいとツヤを与える",
          icon: "truffle",
        },
        {
          name: "ハリ・コシケア成分4種",
          description:
            "コノテガシワ葉・センブリ・オタネニンジン根・レイシエキス配合",
          icon: "bounce",
        },
        {
          name: "Wアプローチ美容カプセル",
          description: "ピンクカプセル×ゴールドカプセルで補修＆ツヤケア",
          icon: "capsule",
        },
      ],
      fragrance: {
        name: "深みのあるウッディアンバーの香り",
        top: ["ナツメグ", "クローブ"],
        middle: ["サンダルウッド", "ローズウッド", "シダーウッド"],
        last: ["アンバー", "パチュリ", "オークモス"],
      },
      technologies: [],
      themeColor: "#1E2D4A",
      placeholderBg: "E5EAF0",
      manufacturer: "メディコス製薬株式会社",
    },
  },
];

/* ------------------------------------------------------------------ */
/* Data access (Shopify Storefront API 差し替えポイント)                */
/* ------------------------------------------------------------------ */

export async function getAllProducts(): Promise<Product[]> {
  return products;
}

export async function getProduct(handle: string): Promise<Product | undefined> {
  return products.find((p) => p.handle === handle);
}

export async function getProductsByCategory(
  categoryId: CategoryId
): Promise<Product[]> {
  return products.filter((p) => p.metafields.categoryId === categoryId);
}

export function getAllProductsSync(): Product[] {
  return products;
}

export function getAllHandles(): string[] {
  return products.map((p) => p.handle);
}

/* ------------------------------------------------------------------ */
/* Taxonomy                                                            */
/* ------------------------------------------------------------------ */

export const CONCERNS: { id: ConcernId; label: string }[] = [
  { id: "split-ends", label: "枝毛・切れ毛" },
  { id: "frizz", label: "うねり・広がり" },
  { id: "dryness", label: "乾燥・バサつき" },
  { id: "volume", label: "ハリ・コシ不足" },
  { id: "color-damage", label: "カラーダメージ" },
  { id: "gloss", label: "ツヤがない" },
];

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: "daily", label: "DAILY CARE" },
  { id: "premium", label: "PREMIUM CARE" },
];

export function concernLabel(id: ConcernId): string {
  return CONCERNS.find((c) => c.id === id)?.label ?? id;
}

export function formatYen(money: Money): string {
  return `${money.amount.toLocaleString("ja-JP")}円`;
}
