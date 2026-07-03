# PHARMA 21 — EC サイトモック 全ソースコード

Next.js 14 (App Router) + TypeScript + Tailwind CSS。
各見出しがファイルパス、その下のコードブロックが中身です。同じパスでファイルを作成して貼り付けてください。

## 目次

- `README.md`
- `.eslintrc.json`
- `.gitignore`
- `next-env.d.ts`
- `next.config.mjs`
- `package.json`
- `postcss.config.mjs`
- `tailwind.config.ts`
- `tsconfig.json`
- `vercel.json`
- `src/app/collections/[slug]/page.tsx`
- `src/app/collections/hair-mask/page.tsx`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/products/[handle]/page.tsx`
- `src/app/subscription/page.tsx`
- `src/components/collection/CollectionHero.tsx`
- `src/components/collection/CollectionView.tsx`
- `src/components/collection/FilterBar.tsx`
- `src/components/collection/ProductCard.tsx`
- `src/components/home/BrandStory.tsx`
- `src/components/home/ConcernFinder.tsx`
- `src/components/home/HeroSection.tsx`
- `src/components/home/PremiumCareFeature.tsx`
- `src/components/home/ProductGrid.tsx`
- `src/components/home/SubscriptionBanner.tsx`
- `src/components/home/UgcGallery.tsx`
- `src/components/layout/CartDrawer.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/layout/Header.tsx`
- `src/components/product/CapsuleSteps.tsx`
- `src/components/product/FragrancePyramid.tsx`
- `src/components/product/ProductGallery.tsx`
- `src/components/product/ProductTabs.tsx`
- `src/components/product/PurchaseOption.tsx`
- `src/components/product/RelatedProducts.tsx`
- `src/components/product/ReviewSection.tsx`
- `src/components/product/SubscriptionFAQ.tsx`
- `src/components/ui/Badge.tsx`
- `src/components/ui/Button.tsx`
- `src/components/ui/IngredientIcon.tsx`
- `src/components/ui/ProductImage.tsx`
- `src/components/ui/Reveal.tsx`
- `src/context/CartContext.tsx`
- `src/data/products.ts`
- `src/data/subscriptionFAQ.ts`

---

### `README.md`

````markdown
# PHARMA 21 — EC サイトモック

日本のヘアケアブランド「PHARMA 21」の EC サイトモック。
Next.js 14 (App Router) + TypeScript + Tailwind CSS。Vercel にそのままデプロイできます。
将来的な Shopify Hydrogen 移行を前提に、商品データは型付き TypeScript で管理しています。

## セットアップ

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 本番ビルド
npm start        # 本番サーバー
```

Node.js 18.17 以上を推奨します。

## Vercel へのデプロイ

```bash
npm i -g vercel
vercel           # 初回：プロジェクト作成
vercel --prod    # 本番デプロイ
```

`vercel.json` を同梱済み。GitHub 連携で push デプロイも可能です。

## ページ構成

| パス | 内容 |
| --- | --- |
| `/` | ストア TOP（Hero / お悩み診断 / 商品紹介 / Premium 処方 / ブランドストーリー / 定期 CTA / UGC） |
| `/collections/hair-mask` | コレクション（カテゴリ・お悩み・並び替えフィルター、URL クエリ連動） |
| `/collections/[slug]` | 将来のコレクション拡張用の動的ルート（shampoo / treatment は「近日公開」表示） |
| `/products/[handle]` | 商品詳細（ギャラリー / 定期・通常切替 / タブ / 香りピラミッド / 関連商品 / FAQ / レビュー） |
| `/subscription` | 定期購入プログラム（特典 / 流れ / FAQ 10 項目 / CTA） |

## ディレクトリ

```
src/
├── app/                  # App Router ページ
├── components/
│   ├── layout/           # Header / Footer / CartDrawer
│   ├── home/             # TOP の各セクション
│   ├── collection/       # FilterBar / ProductCard / CollectionView
│   ├── product/          # Gallery / PurchaseOption / Tabs / FragrancePyramid ...
│   └── ui/               # Button / Badge / ProductImage / IngredientIcon / Reveal
├── context/CartContext.tsx   # localStorage ベースのカート（モック）
└── data/
    ├── products.ts       # 全商品データ（Shopify Storefront API 相当の型）
    └── subscriptionFAQ.ts
```

## Shopify 移行について

`src/data/products.ts` の型は Shopify Storefront API の `Product` に寄せています
（`id` / `handle` / `title` / `description` / `tags` / `images` / `variants` / `priceRange`、
ブランド固有情報は `metafields`）。

データ取得は以下の関数経由に統一しているため、中身を Storefront API のフェッチに
差し替えれば UI 側はほぼ無改修で移行できます。

```ts
getAllProducts()            // 一覧
getProduct(handle)          // 単品
getProductsByCategory(id)   // カテゴリ別
```

- 定期 / 通常購入は `variants`（`sellingPlan: "subscription" | "one-time"`）として表現。
  Shopify の Selling Plan / Subscription API へマッピング可能です。
- カートは現状 `localStorage`（`CartContext`）のモック。決済は Shopify Checkout へ接続します。

## 実装メモ

- フォントは Google Fonts を `<link>` で読み込み（Cormorant Garamond / Jost / Noto Serif JP / Noto Sans JP）。
- 画像は `placehold.co` のプレースホルダー（`next.config.mjs` の `remotePatterns` で許可済み）。
  ネットワーク制限のある環境でビルドすると Next の自動フォント最適化が警告を出しますが、
  Vercel / 通常環境では問題なくビルドされます。
- スクロールアニメーションは framer-motion の `whileInView`。
- タブ / アコーディオンは Radix UI。
- ブランドカラーは `tailwind.config.ts` の `colors`（`pharma-*`）で一元管理。

> 注：Next.js 14 は `next.config.ts` に未対応のため、設定は `next.config.mjs` にしています
> （Next.js 15 へ上げる場合は `.ts` に戻せます）。
````

### `.eslintrc.json`

```json
{
  "extends": "next/core-web-vitals",
  "rules": {
    "@next/next/no-img-element": "off",
    "react/no-unescaped-entities": "off"
  }
}
```

### `.gitignore`

```text
/node_modules
/.next/
/out/
/build
.DS_Store
*.pem
.env*.local
.vercel
next-env.d.ts
```

### `next-env.d.ts`

```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// NOTE: This file should not be edited
// see https://nextjs.org/docs/app/building-your-application/configuring/typescript for more information.
```

### `next.config.mjs`

```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "placehold.co" },
    ],
  },
};

export default nextConfig;
```

### `package.json`

```json
{
  "name": "pharma21-ec",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "@radix-ui/react-accordion": "^1.2.2",
    "@radix-ui/react-tabs": "^1.1.2",
    "framer-motion": "^11.11.17",
    "next": "14.2.35",
    "react": "18.3.1",
    "react-dom": "18.3.1"
  },
  "devDependencies": {
    "@types/node": "^20",
    "@types/react": "^18",
    "@types/react-dom": "^18",
    "autoprefixer": "^10.4.20",
    "eslint": "^8",
    "eslint-config-next": "14.2.35",
    "postcss": "^8.4.49",
    "tailwindcss": "^3.4.15",
    "typescript": "^5"
  }
}
```

### `postcss.config.mjs`

```js
const config = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
export default config;
```

### `tailwind.config.ts`

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base
        "pharma-cream": "#FAFAF8",
        "pharma-ink": "#1A1A1A",
        "pharma-ink-soft": "#4A4A4A",
        "pharma-line": "#E8E4DF",
        // DAILY CARE — soft rose
        "pharma-pink": "#E8C4C4",
        "pharma-pink-accent": "#D4A5A5",
        "pharma-salmon": "#E8A89C",
        // PREMIUM CARE
        "pharma-burgundy": "#8B2635",
        "pharma-navy": "#1E2D4A",
        // Gold
        "pharma-gold": "#C9A84C",
      },
      fontFamily: {
        // Display (EN)
        cormorant: ['"Cormorant Garamond"', "serif"],
        // Body / label (EN)
        jost: ['"Jost"', "sans-serif"],
        // Headings (JP)
        "serif-jp": ['"Noto Serif JP"', "serif"],
        // Body (JP)
        "sans-jp": ['"Noto Sans JP"', "sans-serif"],
      },
      letterSpacing: {
        brand: "0.2em",
        widest2: "0.32em",
      },
      maxWidth: {
        content: "1240px",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s ease-out both",
        "accordion-down": "accordion-down 0.25s ease-out",
        "accordion-up": "accordion-up 0.25s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
```

### `tsconfig.json`

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./src/*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

### `vercel.json`

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs",
  "buildCommand": "next build",
  "installCommand": "npm install"
}
```

### `src/app/collections/[slug]/page.tsx`

```tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { getAllProducts } from "@/data/products";
import CollectionHero from "@/components/collection/CollectionHero";
import CollectionView from "@/components/collection/CollectionView";

/**
 * 将来のコレクション拡張用の動的ルート。
 * 現状データがあるのは hair-mask のみ（静的ルートが優先される）。
 * shampoo / treatment などは、products データ追加後にここで自動表示される想定。
 */
const KNOWN: Record<string, { title: string; subtitle: string }> = {
  "hair-mask": {
    title: "HAIR MASK SERIES",
    subtitle: "あなたの髪悩みに合わせた4種のヘアマスク",
  },
  shampoo: {
    title: "SHAMPOO SERIES",
    subtitle: "頭皮環境から整える、薬剤師発想のシャンプー",
  },
  treatment: {
    title: "TREATMENT SERIES",
    subtitle: "毎日のケアを底上げする、集中トリートメント",
  },
};

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const info = KNOWN[params.slug];
  return {
    title: info ? info.title : "COLLECTION",
    description: info?.subtitle,
  };
}

export default async function DynamicCollectionPage({
  params,
}: {
  params: { slug: string };
}) {
  const info = KNOWN[params.slug];
  const allProducts = await getAllProducts();
  // 現状はヘアマスクのみデータ化されている
  const products =
    params.slug === "hair-mask" ? allProducts : [];

  if (!info || products.length === 0) {
    return (
      <section className="pt-32 pb-24 min-h-[60vh]">
        <div className="max-w-content mx-auto px-5 md:px-8 text-center">
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
            {info ? info.title : "Collection"}
          </p>
          <h1 className="font-serif-jp font-light text-2xl md:text-3xl mt-4">
            {info ? "近日公開予定" : "コレクションが見つかりません"}
          </h1>
          <p className="font-sans-jp text-sm text-pharma-ink-soft mt-4">
            {info
              ? `${info.subtitle}。ラインナップ準備中です。`
              : "URL をご確認ください。"}
          </p>
          <Link
            href="/collections/hair-mask"
            className="inline-block mt-8 font-jost text-[11px] tracking-[0.15em] uppercase border-b border-pharma-ink pb-1"
          >
            ヘアマスクを見る
          </Link>
        </div>
      </section>
    );
  }

  return (
    <>
      <CollectionHero
        title={info.title}
        subtitle={info.subtitle}
        products={products}
      />
      <Suspense fallback={<div className="min-h-[40vh]" />}>
        <CollectionView products={products} />
      </Suspense>
    </>
  );
}
```

### `src/app/collections/hair-mask/page.tsx`

```tsx
import { Suspense } from "react";
import type { Metadata } from "next";
import { getAllProducts } from "@/data/products";
import CollectionHero from "@/components/collection/CollectionHero";
import CollectionView from "@/components/collection/CollectionView";

export const metadata: Metadata = {
  title: "HAIR MASK SERIES | 髪悩みに合わせた4種のヘアマスク",
  description:
    "枝毛・うねり・乾燥・ハリコシ不足など、髪悩みに合わせて選べる PHARMA 21 のヘアマスク4種。DAILY CARE / PREMIUM CARE から探せます。",
};

export default async function HairMaskCollectionPage() {
  const products = await getAllProducts();

  return (
    <>
      <CollectionHero
        title="HAIR MASK SERIES"
        subtitle="あなたの髪悩みに合わせた4種のヘアマスク"
        products={products}
      />
      <Suspense fallback={<div className="min-h-[40vh]" />}>
        <CollectionView products={products} />
      </Suspense>
    </>
  );
}
```

### `src/app/globals.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --pharma-cream: #fafaf8;
  --pharma-ink: #1a1a1a;
}

@layer base {
  html {
    scroll-behavior: smooth;
  }

  body {
    background-color: var(--pharma-cream);
    color: var(--pharma-ink);
    font-family: "Noto Sans JP", "Jost", -apple-system, BlinkMacSystemFont,
      sans-serif;
    font-weight: 300;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }

  ::selection {
    background-color: #e8c4c4;
    color: #1a1a1a;
  }

  :focus-visible {
    outline: 2px solid #8b2635;
    outline-offset: 2px;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
  /* Hide scrollbar for horizontal thumbnail rails while keeping scroll */
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### `src/app/layout.tsx`

```tsx
import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";

export const metadata: Metadata = {
  metadataBase: new URL("https://pharma21.example.com"),
  title: {
    default: "PHARMA 21 | 薬剤師が研究・開発した頭皮ケア発想のヘアケア",
    template: "%s | PHARMA 21",
  },
  description:
    "PHARMA 21 は、頭皮のターンオーバー周期21日に着目し、薬剤師監修・製薬レベルの品質管理で開発したヘアケアブランド。悩みに合わせた4種のヘアマスク。",
  openGraph: {
    title: "PHARMA 21",
    description: "薬剤師が研究・開発した、製薬レベルの処方でつくるヘアケアブランド",
    type: "website",
    locale: "ja_JP",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400&family=Jost:wght@300;400&family=Noto+Sans+JP:wght@300;400&family=Noto+Serif+JP:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CartProvider>
          <Header />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
```

### `src/app/page.tsx`

```tsx
import { getAllProducts } from "@/data/products";
import HeroSection from "@/components/home/HeroSection";
import ConcernFinder from "@/components/home/ConcernFinder";
import ProductGrid from "@/components/home/ProductGrid";
import PremiumCareFeature from "@/components/home/PremiumCareFeature";
import BrandStory from "@/components/home/BrandStory";
import SubscriptionBanner from "@/components/home/SubscriptionBanner";
import UgcGallery from "@/components/home/UgcGallery";

export default async function HomePage() {
  const products = await getAllProducts();

  return (
    <>
      <HeroSection products={products} />
      <ConcernFinder />
      <ProductGrid products={products} />
      <PremiumCareFeature />
      <BrandStory />
      <SubscriptionBanner />
      <UgcGallery />
    </>
  );
}
```

### `src/app/products/[handle]/page.tsx`

```tsx
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getProduct,
  getAllProducts,
  getAllHandles,
} from "@/data/products";
import { productSubscriptionFAQ } from "@/data/subscriptionFAQ";
import { CategoryBadge } from "@/components/ui/Badge";
import ProductGallery from "@/components/product/ProductGallery";
import PurchaseOption from "@/components/product/PurchaseOption";
import ProductTabs from "@/components/product/ProductTabs";
import RelatedProducts from "@/components/product/RelatedProducts";
import SubscriptionFAQ from "@/components/product/SubscriptionFAQ";
import ReviewSection from "@/components/product/ReviewSection";

export function generateStaticParams() {
  return getAllHandles().map((handle) => ({ handle }));
}

export async function generateMetadata({
  params,
}: {
  params: { handle: string };
}): Promise<Metadata> {
  const product = await getProduct(params.handle);
  if (!product) return { title: "商品が見つかりません" };
  const m = product.metafields;
  return {
    title: `${product.title}｜${m.nameEn}`,
    description: `${m.catchCopy}。${m.subCopy}。${m.featureTags.join(
      "・"
    )}。${product.title}（${m.volume}）— PHARMA 21 ${m.categoryLabel}。`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: { handle: string };
}) {
  const product = await getProduct(params.handle);
  if (!product) notFound();

  const all = await getAllProducts();
  const related = all.filter((p) => p.handle !== product.handle);
  const m = product.metafields;

  return (
    <>
      {/* Section A: main visual */}
      <section className="pt-20 md:pt-28">
        <div className="max-w-content mx-auto px-5 md:px-8">
          {/* Breadcrumb */}
          <nav className="font-jost text-[10px] tracking-[0.12em] uppercase text-pharma-ink-soft mb-8">
            <Link href="/" className="hover:text-pharma-ink">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/collections/hair-mask" className="hover:text-pharma-ink">
              Hair Mask
            </Link>
            <span className="mx-2">/</span>
            <span className="text-pharma-ink">{product.title}</span>
          </nav>

          <div className="grid md:grid-cols-2 gap-8 md:gap-14">
            <ProductGallery images={product.images} title={product.title} />

            <div>
              <CategoryBadge categoryId={m.categoryId} />
              <p className="font-jost text-[11px] tracking-[0.18em] uppercase text-pharma-ink-soft mt-5">
                {m.nameEn}
              </p>
              <h1 className="font-serif-jp font-light text-[1.9rem] md:text-[2rem] mt-2 leading-snug">
                {product.title}
              </h1>
              <p
                className="font-serif-jp italic text-lg mt-3"
                style={{ color: m.isPremium ? m.themeColor : "#8B2635" }}
              >
                {m.catchCopy}
              </p>
              <p className="font-jost text-[12px] text-pharma-ink-soft mt-3">
                {m.volume}
              </p>

              <div className="mt-7">
                <PurchaseOption product={product} />
              </div>

              {/* concern tags */}
              <div className="flex flex-wrap gap-2 mt-6">
                {m.featureTags.map((t) => (
                  <span
                    key={t}
                    className="font-sans-jp text-[11px] text-pharma-ink-soft border border-pharma-line rounded-full px-3 py-1"
                  >
                    #{t}
                  </span>
                ))}
              </div>

              <p className="font-sans-jp text-[13px] text-pharma-ink-soft leading-relaxed mt-6">
                {m.featureTexts[0]}
              </p>

              <p className="font-jost text-[10px] tracking-[0.12em] uppercase text-pharma-ink-soft mt-8">
                製造：{m.manufacturer}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section B: tabs */}
      <section className="py-16 md:py-24">
        <div className="max-w-content mx-auto px-5 md:px-8">
          <ProductTabs product={product} />
        </div>
      </section>

      {/* Section C: related */}
      <RelatedProducts products={related} />

      {/* Section D: subscription FAQ */}
      <section className="py-16 md:py-20">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <SubscriptionFAQ items={productSubscriptionFAQ} />
          <div className="mt-8">
            <Link
              href="/subscription"
              className="font-jost text-[11px] tracking-[0.14em] uppercase border-b border-pharma-ink pb-1 hover:text-pharma-burgundy hover:border-pharma-burgundy transition-colors"
            >
              定期購入について詳しく
            </Link>
          </div>
        </div>
      </section>

      {/* Section E: reviews */}
      <ReviewSection />
    </>
  );
}
```

### `src/app/subscription/page.tsx`

```tsx
import type { Metadata } from "next";
import { subscriptionFAQ } from "@/data/subscriptionFAQ";
import SubscriptionFAQ from "@/components/product/SubscriptionFAQ";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "定期購入プログラム | 20%OFF・送料無料",
  description:
    "PHARMA 21 の定期購入プログラム。通常価格から20%OFF、送料無料、いつでも解約・頻度変更・スキップが可能です。よくある質問もご確認いただけます。",
};

const BENEFITS = [
  {
    en: "20% OFF",
    title: "毎回20%OFF",
    body: "通常価格から常に20%OFF。続けるほどうれしい価格でお届けします。",
  },
  {
    en: "FREE SHIPPING",
    title: "送料無料",
    body: "回数にかかわらず、全国どこでも送料無料でお届けします。",
  },
  {
    en: "FLEXIBLE",
    title: "解約・変更自由",
    body: "次回お届けの3日前まで、マイページからいつでも解約・変更できます。",
  },
  {
    en: "YOUR PACE",
    title: "頻度が選べる",
    body: "1ヶ月 / 2ヶ月 / 3ヶ月ごとから、暮らしに合わせて選べます。",
  },
];

const FLOW = [
  { n: "01", title: "お申し込み", body: "商品ページで「定期購入」を選び、配送頻度を指定するだけ。" },
  { n: "02", title: "初回配送", body: "初回から20%OFF・送料無料でお届け。すぐにケアを始められます。" },
  { n: "03", title: "定期配送", body: "指定の頻度で自動でお届け。スキップ・変更・解約はいつでも可能。" },
];

export default function SubscriptionPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 md:pt-36 pb-16">
        <div className="max-w-content mx-auto px-5 md:px-8 text-center">
          <Reveal>
            <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
              Subscription Program
            </p>
            <h1 className="font-serif-jp font-light text-3xl md:text-[2.6rem] mt-4 leading-snug">
              定期購入で、続けるケアを
              <br className="hidden md:block" />
              もっと心地よく。
            </h1>
            <p className="font-sans-jp text-sm text-pharma-ink-soft mt-5 max-w-md mx-auto leading-relaxed">
              20%OFF・送料無料。あなたのペースで、無理なく続けられる定期購入プログラムです。
            </p>
          </Reveal>
        </div>
      </section>

      {/* Benefits */}
      <section className="pb-8">
        <div className="max-w-content mx-auto px-5 md:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.en} delay={i * 0.06}>
              <div className="h-full border border-pharma-line bg-white p-7 flex flex-col">
                <p className="font-cormorant text-2xl text-pharma-burgundy tracking-wide">
                  {b.en}
                </p>
                <h3 className="font-serif-jp text-lg mt-3">{b.title}</h3>
                <p className="font-sans-jp text-[13px] text-pharma-ink-soft mt-3 leading-relaxed">
                  {b.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Flow */}
      <section className="py-20 md:py-24">
        <div className="max-w-content mx-auto px-5 md:px-8">
          <Reveal className="text-center mb-14">
            <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
              How it works
            </p>
            <h2 className="font-serif-jp font-light text-2xl md:text-3xl mt-3">
              ご利用の流れ
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-8">
            {FLOW.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="relative text-center px-4">
                  {i < FLOW.length - 1 && (
                    <span className="hidden md:block absolute top-5 left-[calc(50%+28px)] right-[-40%] h-px bg-pharma-line" />
                  )}
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-pharma-burgundy text-pharma-burgundy font-jost text-sm">
                    {s.n}
                  </span>
                  <h3 className="font-serif-jp text-lg mt-5">{s.title}</h3>
                  <p className="font-sans-jp text-[13px] text-pharma-ink-soft mt-2 leading-relaxed max-w-[260px] mx-auto">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 md:py-20 bg-pharma-cream">
        <div className="max-w-3xl mx-auto px-5 md:px-8">
          <Reveal>
            <SubscriptionFAQ items={subscriptionFAQ} title="よくある質問" />
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-pharma-burgundy text-white py-20">
        <div className="max-w-content mx-auto px-5 md:px-8 text-center">
          <h2 className="font-serif-jp font-light text-2xl md:text-3xl">
            今日から、定期購入を始める。
          </h2>
          <p className="font-sans-jp text-sm text-white/80 mt-4">
            気になるヘアマスクを選んで、20%OFFでスタート。
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/collections/hair-mask" variant="gold" size="lg">
              定期購入を始める
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
```

### `src/components/collection/CollectionHero.tsx`

```tsx
import Image from "next/image";
import { Product } from "@/data/products";

export default function CollectionHero({
  title,
  subtitle,
  products,
}: {
  title: string;
  subtitle: string;
  products: Product[];
}) {
  return (
    <section className="pt-16 md:pt-20">
      <div className="max-w-content mx-auto px-5 md:px-8 py-12 md:py-16 grid md:grid-cols-2 gap-8 items-center min-h-[46vh]">
        <div>
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
            Collection
          </p>
          <h1 className="font-cormorant text-4xl md:text-5xl tracking-wide mt-3">
            {title}
          </h1>
          <p className="font-sans-jp text-sm text-pharma-ink-soft mt-5 leading-relaxed max-w-sm">
            {subtitle}
          </p>
        </div>
        <div className="grid grid-cols-4 gap-2 md:gap-3">
          {products.slice(0, 4).map((p) => (
            <div
              key={p.handle}
              className="relative aspect-[3/4] bg-white border border-pharma-line overflow-hidden"
            >
              <Image
                src={p.images[0].url}
                alt={p.title}
                fill
                sizes="20vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

### `src/components/collection/CollectionView.tsx`

```tsx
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
```

### `src/components/collection/FilterBar.tsx`

```tsx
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
```

### `src/components/collection/ProductCard.tsx`

```tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { CategoryBadge } from "@/components/ui/Badge";
import { Product, concernLabel, formatYen } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const m = product.metafields;
  const sub = product.variants.find((v) => v.sellingPlan === "subscription")!;
  const onetime = product.variants.find((v) => v.sellingPlan === "one-time")!;

  const addSubscription = () =>
    addItem({
      handle: product.handle,
      title: product.title,
      nameEn: m.nameEn,
      image: product.images[0].url,
      unitPrice: sub.price.amount,
      sellingPlan: "subscription",
      interval: "1month",
    });

  const addOnetime = () =>
    addItem({
      handle: product.handle,
      title: product.title,
      nameEn: m.nameEn,
      image: product.images[0].url,
      unitPrice: onetime.price.amount,
      sellingPlan: "one-time",
    });

  return (
    <div className="group bg-white border border-pharma-line flex flex-col">
      <Link href={`/products/${product.handle}`} className="relative block">
        <div className="relative aspect-square bg-[#fbfbf9] overflow-hidden">
          <Image
            src={product.images[0].url}
            alt={product.title}
            fill
            sizes="(max-width:768px) 100vw, 45vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          <div className="absolute top-3 left-3">
            <CategoryBadge categoryId={m.categoryId} />
          </div>
          {/* hover summary */}
          <div className="absolute inset-x-0 bottom-0 bg-pharma-cream/92 backdrop-blur-sm px-5 py-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 hidden md:block">
            <p className="font-sans-jp text-[12px] leading-relaxed text-pharma-ink-soft line-clamp-3">
              {product.description}
            </p>
          </div>
        </div>
      </Link>

      <div className="p-5 flex flex-col flex-1">
        <p className="font-jost text-[10px] tracking-[0.16em] text-pharma-ink-soft uppercase">
          {m.nameEn}
        </p>
        <Link href={`/products/${product.handle}`}>
          <h3 className="font-serif-jp text-lg mt-1.5 hover:text-pharma-burgundy transition-colors">
            {product.title}
          </h3>
        </Link>
        <p className="font-jost text-[11px] text-pharma-ink-soft mt-1">{m.volume}</p>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {m.concerns.map((c) => (
            <span
              key={c}
              className="font-sans-jp text-[10px] text-pharma-ink-soft border border-pharma-line rounded-full px-2 py-0.5"
            >
              #{concernLabel(c)}
            </span>
          ))}
        </div>

        <div className="mt-4 flex items-end gap-3">
          <span className="font-jost text-[12px] text-pharma-ink-soft line-through">
            {formatYen(onetime.price)}
          </span>
          <span className="font-jost text-pharma-burgundy text-xl leading-none">
            {formatYen(sub.price)}
          </span>
          <span className="font-jost text-[10px] text-pharma-burgundy border border-pharma-burgundy px-1.5 py-0.5">
            20%OFF
          </span>
        </div>

        <div className="mt-auto pt-5 space-y-2">
          <button
            onClick={addSubscription}
            className="w-full bg-pharma-burgundy text-white font-jost tracking-[0.14em] uppercase text-[11px] py-3.5 hover:bg-[#741d2b] transition-colors"
          >
            定期で購入
          </button>
          <button
            onClick={addOnetime}
            className="w-full font-jost tracking-[0.12em] uppercase text-[11px] text-pharma-ink-soft py-1.5 hover:text-pharma-ink transition-colors underline underline-offset-4 decoration-pharma-line"
          >
            通常購入で追加
          </button>
        </div>
      </div>
    </div>
  );
}
```

### `src/components/home/BrandStory.tsx`

```tsx
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

export default function BrandStory() {
  return (
    <section id="brand-story" className="py-20 md:py-28">
      <div className="max-w-content mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <Reveal>
          <div className="relative aspect-[4/5] bg-white border border-pharma-line overflow-hidden">
            <Image
              src="https://placehold.co/700x875/F2ECEC/4a4a4a?text=BRAND+STORY"
              alt="製薬レベルのクリーンルームで研究・製造される PHARMA 21"
              fill
              sizes="(max-width:768px) 90vw, 45vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
            Brand Story
          </p>
          <h2 className="font-cormorant text-3xl md:text-4xl mt-4 leading-tight">
            Born from a passion
            <br />
            for scalp care
          </h2>
          <div className="w-12 h-px bg-pharma-burgundy my-7" />
          <p className="font-sans-jp text-sm md:text-[15px] text-pharma-ink-soft leading-[2] max-w-xl">
            PHARMA 21は、頭皮ケアへの探究心から生まれたブランドです。「PHARMA」は製薬会社を意味し、「21」は頭皮のターンオーバー周期である21日を象徴しています。製薬レベルのクリーンルーム（空気清浄度1万クラス）で研究・製造し、薬剤師監修のもと、頭皮の微生態バランスを整える処方を追求しています。
          </p>
          <Link
            href="/#brand-story"
            className="inline-block font-jost text-[11px] tracking-[0.18em] uppercase mt-8 border-b border-pharma-ink pb-1 hover:text-pharma-burgundy hover:border-pharma-burgundy transition-colors"
          >
            ブランドについて詳しく
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
```

### `src/components/home/ConcernFinder.tsx`

```tsx
import Link from "next/link";
import { CONCERNS } from "@/data/products";
import Reveal from "@/components/ui/Reveal";

export default function ConcernFinder() {
  return (
    <section
      className="py-20 md:py-28"
      style={{
        background: "linear-gradient(120deg, #FDF5F5 0%, #F5EEF8 100%)",
      }}
    >
      <div className="max-w-content mx-auto px-5 md:px-8 text-center">
        <Reveal>
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
            Concern Finder
          </p>
          <h2 className="font-serif-jp font-light text-2xl md:text-[2rem] mt-4">
            あなたの髪悩みはどれ？
          </h2>
          <p className="font-sans-jp text-sm text-pharma-ink-soft mt-3">
            気になる悩みを選ぶと、おすすめのヘアマスクが見つかります。
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-3 mt-10 max-w-2xl mx-auto">
            {CONCERNS.map((c) => (
              <Link
                key={c.id}
                href={`/collections/hair-mask?concern=${c.id}`}
                className="font-sans-jp text-sm bg-white/70 hover:bg-white border border-white hover:border-pharma-pink-accent text-pharma-ink px-6 py-3 transition-all hover:shadow-sm"
              >
                {c.label}
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
```

### `src/components/home/HeroSection.tsx`

```tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { Product } from "@/data/products";

export default function HeroSection({ products }: { products: Product[] }) {
  return (
    <section className="relative min-h-[100svh] flex items-center bg-pharma-cream overflow-hidden pt-16">
      {/* subtle radial wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(120% 80% at 85% 20%, #FDF5F5 0%, rgba(250,250,248,0) 55%)",
        }}
      />

      <div className="relative max-w-content mx-auto px-5 md:px-8 w-full grid md:grid-cols-2 gap-10 items-center">
        {/* Text */}
        <div className="order-2 md:order-1 py-10 md:py-0">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft"
          >
            PHARMA 21 Hair Care Series
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="font-serif-jp font-light text-[2.6rem] leading-[1.25] md:text-[3.5rem] md:leading-[1.22] mt-5 text-balance"
          >
            頭皮から変わる、
            <br />
            美しい髪へ。
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22 }}
            className="font-sans-jp text-sm md:text-[15px] text-pharma-ink-soft mt-6 leading-relaxed max-w-md"
          >
            薬剤師が研究・開発した、製薬レベルの処方でつくるヘアケアブランド。
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.34 }}
            className="flex flex-wrap gap-3 mt-9"
          >
            <Button href="/collections/hair-mask" variant="dark" size="lg">
              ヘアマスクを見る
            </Button>
            <Button href="/subscription" variant="outline" size="lg">
              定期購入について
            </Button>
          </motion.div>
        </div>

        {/* Layered product visuals */}
        <div className="order-1 md:order-2 relative h-[46vh] md:h-[74vh]">
          {products.slice(0, 4).map((p, i) => {
            const positions = [
              "left-[6%] top-[10%] rotate-[-8deg] z-20",
              "left-[30%] top-[4%] rotate-[-2deg] z-30",
              "left-[24%] top-[42%] rotate-[5deg] z-10",
              "left-[52%] top-[34%] rotate-[10deg] z-0",
            ];
            return (
              <motion.div
                key={p.handle}
                initial={{ opacity: 0, y: 40, rotate: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
                className={`absolute w-[40%] md:w-[42%] aspect-[3/4] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.25)] ${positions[i]}`}
              >
                <div className="relative w-full h-full bg-white border border-pharma-line overflow-hidden">
                  <Image
                    src={p.images[0].url}
                    alt={p.title}
                    fill
                    sizes="(max-width:768px) 40vw, 20vw"
                    priority={i < 2}
                    className="object-cover"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-pharma-ink-soft">
        <span className="font-jost text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        <span className="w-px h-8 bg-pharma-line" />
      </div>
    </section>
  );
}
```

### `src/components/home/PremiumCareFeature.tsx`

```tsx
import CapsuleSteps from "@/components/product/CapsuleSteps";
import Reveal from "@/components/ui/Reveal";

export default function PremiumCareFeature() {
  return (
    <section className="bg-pharma-ink text-pharma-cream py-20 md:py-28">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <Reveal className="text-center mb-14">
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-gold">
            Premium Care 共通処方
          </p>
          <h2 className="font-serif-jp font-light text-2xl md:text-[2.1rem] mt-4">
            Wアプローチ美容カプセル
          </h2>
          <p className="font-sans-jp text-sm text-pharma-cream/60 mt-4 max-w-lg mx-auto leading-relaxed">
            ダメージ補修とツヤケア、2種のカプセルが髪の水分に反応してほぐれ、
            美容成分を毛髪のすみずみへ届けます。
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <CapsuleSteps variant="dark" />
        </Reveal>
      </div>
    </section>
  );
}
```

### `src/components/home/ProductGrid.tsx`

```tsx
import Link from "next/link";
import Image from "next/image";
import { Product, concernLabel, formatYen } from "@/data/products";
import Reveal from "@/components/ui/Reveal";

function HomeCard({ product }: { product: Product }) {
  const m = product.metafields;
  const sub = product.variants.find((v) => v.sellingPlan === "subscription");
  return (
    <Link
      href={`/products/${product.handle}`}
      className="group block bg-white border border-pharma-line hover:border-pharma-ink-soft/40 transition-colors"
    >
      <div className="relative aspect-square bg-[#fbfbf9] overflow-hidden">
        <Image
          src={product.images[0].url}
          alt={product.title}
          fill
          sizes="(max-width:768px) 90vw, 30vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-5">
        <p className="font-jost text-[10px] tracking-[0.16em] text-pharma-ink-soft uppercase">
          {m.nameEn}
        </p>
        <h4 className="font-serif-jp text-lg mt-1.5">{product.title}</h4>
        <p className="font-jost text-[11px] text-pharma-ink-soft mt-1">{m.volume}</p>

        <div className="flex flex-wrap gap-1.5 mt-3">
          {m.concerns.map((c) => (
            <span
              key={c}
              className="font-sans-jp text-[10px] text-pharma-ink-soft border border-pharma-line rounded-full px-2 py-0.5"
            >
              #{concernLabel(c)}
            </span>
          ))}
        </div>

        <div className="flex items-end justify-between mt-4">
          <div>
            <p className="font-jost text-[11px] text-pharma-ink-soft line-through">
              {formatYen(product.priceRange.maxVariantPrice)}
            </p>
            <p className="font-jost text-pharma-burgundy text-lg leading-none">
              {sub && formatYen(sub.price)}
              <span className="text-[10px] ml-1 tracking-wide">定期</span>
            </p>
          </div>
          <span className="font-jost text-[10px] tracking-[0.15em] uppercase border-b border-pharma-ink pb-0.5 group-hover:border-pharma-burgundy group-hover:text-pharma-burgundy transition-colors">
            詳細を見る
          </span>
        </div>
      </div>
    </Link>
  );
}

function ColumnHeading({
  en,
  accent,
}: {
  en: string;
  accent: "pink" | "gold";
}) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <h3 className="font-jost tracking-[0.22em] uppercase text-sm">{en}</h3>
      <span
        className={`flex-1 h-px ${
          accent === "gold" ? "bg-pharma-gold" : "bg-pharma-pink-accent"
        }`}
      />
    </div>
  );
}

export default function ProductGrid({ products }: { products: Product[] }) {
  const daily = products.filter((p) => p.metafields.categoryId === "daily");
  const premium = products.filter((p) => p.metafields.categoryId === "premium");

  return (
    <section id="hair-mask" className="py-20 md:py-28">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <Reveal className="text-center mb-14">
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
            Line Up
          </p>
          <h2 className="font-cormorant text-3xl md:text-4xl tracking-wide mt-3">
            Hair Mask Series
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* DAILY */}
          <Reveal className="p-6 md:p-8 bg-pharma-pink/15 border border-pharma-pink/40">
            <ColumnHeading en="DAILY CARE" accent="pink" />
            <p className="font-sans-jp text-[13px] text-pharma-ink-soft mb-7 leading-relaxed">
              毎日のケアで、蓄積ダメージを整える。デイリーに使える補修ヘアマスク。
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {daily.map((p) => (
                <HomeCard key={p.handle} product={p} />
              ))}
            </div>
          </Reveal>

          {/* PREMIUM */}
          <Reveal delay={0.1} className="p-6 md:p-8 bg-pharma-cream border border-pharma-line">
            <ColumnHeading en="PREMIUM CARE" accent="gold" />
            <p className="font-sans-jp text-[13px] text-pharma-ink-soft mb-7 leading-relaxed">
              製薬基準の美容カプセル処方。サロン系高機能の集中補修ヘアマスク。
            </p>
            <div className="grid sm:grid-cols-2 gap-5">
              {premium.map((p) => (
                <HomeCard key={p.handle} product={p} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
```

### `src/components/home/SubscriptionBanner.tsx`

```tsx
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

const BENEFITS = [
  "通常価格から20%OFF",
  "送料無料",
  "いつでも解約・変更可能",
  "配送頻度が選べる（1ヶ月 / 2ヶ月 / 3ヶ月）",
];

export default function SubscriptionBanner() {
  return (
    <section className="bg-pharma-burgundy text-white py-20 md:py-24">
      <div className="max-w-content mx-auto px-5 md:px-8 grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-gold">
            Subscription
          </p>
          <h2 className="font-serif-jp font-light text-2xl md:text-[2rem] mt-4 leading-snug">
            定期購入で、毎日のケアを
            <br className="hidden md:block" />
            もっとスマートに
          </h2>
          <div className="mt-8">
            <Button href="/subscription" variant="gold" size="lg">
              定期購入を始める
            </Button>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <ul className="space-y-4">
            {BENEFITS.map((b) => (
              <li key={b} className="flex items-center gap-4">
                <span className="shrink-0 w-6 h-6 rounded-full border border-pharma-gold flex items-center justify-center text-pharma-gold">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M5 12l4 4L19 6" />
                  </svg>
                </span>
                <span className="font-sans-jp text-[15px]">{b}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
```

### `src/components/home/UgcGallery.tsx`

```tsx
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";

const BGS = ["F5E0E0", "F5E5E0", "F5E8EA", "E5EAF0", "F2ECEC", "FDF5F5"];

export default function UgcGallery() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <Reveal className="text-center mb-12">
          <p className="font-jost text-[11px] tracking-widest2 uppercase text-pharma-ink-soft">
            Instagram
          </p>
          <h2 className="font-cormorant text-3xl md:text-4xl mt-3 tracking-wide">
            #PHARMA21
          </h2>
        </Reveal>

        <div className="grid grid-cols-3 gap-2 md:gap-3">
          {BGS.map((bg, i) => (
            <a
              key={i}
              href="#"
              className="group relative aspect-square bg-white border border-pharma-line overflow-hidden"
            >
              <Image
                src={`https://placehold.co/400x400/${bg}/4a4a4a?text=%23PHARMA21`}
                alt={`ユーザー投稿 ${i + 1}`}
                fill
                sizes="(max-width:768px) 33vw, 20vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </a>
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-block font-jost text-[11px] tracking-[0.18em] uppercase border border-pharma-ink px-8 py-3.5 hover:bg-pharma-ink hover:text-pharma-cream transition-colors"
          >
            Instagramをフォロー
          </a>
        </div>
      </div>
    </section>
  );
}
```

### `src/components/layout/CartDrawer.tsx`

```tsx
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
```

### `src/components/layout/Footer.tsx`

```tsx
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
```

### `src/components/layout/Header.tsx`

```tsx
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

const NAV = [
  { label: "TOP", href: "/" },
  { label: "HAIR MASK", href: "/collections/hair-mask" },
  { label: "ALL PRODUCTS", href: "/collections/hair-mask" },
  { label: "ABOUT", href: "/#brand-story" },
  { label: "定期購入について", href: "/subscription" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { count, openCart } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-pharma-cream/85 backdrop-blur-md border-b border-pharma-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="max-w-content mx-auto px-5 md:px-8 h-16 md:h-20 flex items-center justify-between">
        {/* Left: mobile menu toggle */}
        <button
          className="md:hidden -ml-1 p-1"
          aria-label="メニューを開く"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="block w-6 h-px bg-pharma-ink mb-1.5" />
          <span className="block w-6 h-px bg-pharma-ink mb-1.5" />
          <span className="block w-4 h-px bg-pharma-ink" />
        </button>

        {/* Logo */}
        <Link
          href="/"
          className="font-cormorant text-xl md:text-2xl tracking-brand font-normal absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0"
        >
          PHARMA <span className="text-pharma-burgundy">21</span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="font-jost text-[11px] tracking-[0.18em] uppercase text-pharma-ink-soft hover:text-pharma-ink transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right icons */}
        <div className="flex items-center gap-4 md:gap-5">
          <button aria-label="検索" className="p-1 hidden md:block">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
          </button>
          <button aria-label="カート" onClick={openCart} className="relative p-1">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <path d="M6 8h12l-1 12H7L6 8z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-pharma-burgundy text-white text-[9px] font-jost flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-pharma-cream border-t border-pharma-line animate-fade-up">
          <nav className="flex flex-col px-6 py-4">
            {NAV.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-sans-jp text-sm py-3 border-b border-pharma-line/60 last:border-0"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
```

### `src/components/product/CapsuleSteps.tsx`

```tsx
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
```

### `src/components/product/FragrancePyramid.tsx`

```tsx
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
```

### `src/components/product/ProductGallery.tsx`

```tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { ProductImage } from "@/data/products";

export default function ProductGallery({
  images,
  title,
}: {
  images: ProductImage[];
  title: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col-reverse md:flex-row gap-4">
      {/* Thumbnails */}
      <div className="flex md:flex-col gap-3 md:w-20 overflow-x-auto no-scrollbar">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`画像 ${i + 1} を表示`}
            className={`relative shrink-0 w-16 h-16 md:w-20 md:h-20 bg-white border overflow-hidden transition-colors ${
              active === i ? "border-pharma-ink" : "border-pharma-line"
            }`}
          >
            <Image
              src={img.url}
              alt={img.altText}
              fill
              sizes="80px"
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Main */}
      <div className="relative flex-1 aspect-square bg-[#fbfbf9] border border-pharma-line overflow-hidden">
        <Image
          key={active}
          src={images[active].url}
          alt={images[active].altText}
          fill
          priority
          sizes="(max-width:768px) 100vw, 45vw"
          className="object-cover animate-fade-up"
        />
      </div>
    </div>
  );
}
```

### `src/components/product/ProductTabs.tsx`

```tsx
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
```

### `src/components/product/PurchaseOption.tsx`

```tsx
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
```

### `src/components/product/RelatedProducts.tsx`

```tsx
import Link from "next/link";
import Image from "next/image";
import { Product, concernLabel, formatYen } from "@/data/products";

export default function RelatedProducts({
  products,
}: {
  products: Product[];
}) {
  return (
    <section className="py-16 md:py-24 bg-pharma-cream">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <h2 className="font-serif-jp font-light text-xl md:text-2xl mb-2">
          他のお悩みにはこちら
        </h2>
        <p className="font-sans-jp text-[13px] text-pharma-ink-soft mb-10">
          髪悩みに合わせて選べる、他のヘアマスク。
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {products.map((p) => {
            const m = p.metafields;
            const sub = p.variants.find((v) => v.sellingPlan === "subscription")!;
            return (
              <Link
                key={p.handle}
                href={`/products/${p.handle}`}
                className="group block bg-white border border-pharma-line"
              >
                <div className="relative aspect-square bg-[#fbfbf9] overflow-hidden">
                  <Image
                    src={p.images[0].url}
                    alt={p.title}
                    fill
                    sizes="(max-width:768px) 90vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-4">
                  <p className="font-jost text-[9px] tracking-[0.16em] uppercase text-pharma-ink-soft">
                    {m.nameEn}
                  </p>
                  <h3 className="font-serif-jp text-base mt-1">{p.title}</h3>
                  <p className="font-sans-jp text-[11px] text-pharma-ink-soft mt-2 leading-relaxed">
                    こんな方に：
                    {concernLabel(m.concerns[0])}が気になる方
                  </p>
                  <p className="font-jost text-pharma-burgundy text-sm mt-2">
                    {formatYen(sub.price)}
                    <span className="text-[10px] ml-1">定期</span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
```

### `src/components/product/ReviewSection.tsx`

```tsx
function Stars({ value = 5 }: { value?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`5段階中 ${value}`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 24 24" aria-hidden>
          <path
            d="M12 2l2.9 6.3 6.9.7-5.1 4.7 1.4 6.8L12 17.8 5.9 20.5l1.4-6.8L2.2 9l6.9-.7L12 2z"
            fill={i <= value ? "#C9A84C" : "none"}
            stroke="#C9A84C"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      ))}
    </span>
  );
}

const REVIEWS = [
  {
    name: "R.K さん",
    concern: "ブリーチ毛のパサつき",
    stars: 5,
    body: "ブリーチを繰り返してゴワゴワだった毛先が、1回でするんとまとまりました。香りも上品で気に入っています。",
  },
  {
    name: "M.T さん",
    concern: "うねり・広がり",
    stars: 5,
    body: "梅雨の広がりが気になって使い始めました。翌朝のまとまりが違います。定期にして正解でした。",
  },
  {
    name: "Y.S さん",
    concern: "ハリ・コシ不足",
    stars: 4,
    body: "ぺたっとしがちな髪に根元からハリが出た感じ。少し価格は高めですが、質感を考えると納得です。",
  },
];

export default function ReviewSection() {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-content mx-auto px-5 md:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="font-serif-jp font-light text-xl md:text-2xl">
              ユーザーレビュー
            </h2>
            <div className="flex items-center gap-3 mt-3">
              <Stars value={5} />
              <span className="font-jost text-lg">4.8</span>
              <span className="font-sans-jp text-[13px] text-pharma-ink-soft">
                / 87件
              </span>
            </div>
          </div>
          <a
            href="#"
            className="font-jost text-[11px] tracking-[0.14em] uppercase border-b border-pharma-ink pb-1 self-start sm:self-auto"
          >
            すべてのレビューを見る
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {REVIEWS.map((r) => (
            <div key={r.name} className="border border-pharma-line p-6 bg-white">
              <Stars value={r.stars} />
              <p className="font-jost text-[10px] tracking-wider uppercase text-pharma-ink-soft mt-3">
                お悩み：{r.concern}
              </p>
              <p className="font-sans-jp text-[13px] leading-relaxed mt-3">
                {r.body}
              </p>
              <p className="font-sans-jp text-[12px] text-pharma-ink-soft mt-4">
                — {r.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
```

### `src/components/product/SubscriptionFAQ.tsx`

```tsx
"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { FAQItem } from "@/data/subscriptionFAQ";

export default function SubscriptionFAQ({
  items,
  title = "定期購入について",
}: {
  items: FAQItem[];
  title?: string;
}) {
  return (
    <div>
      {title && (
        <h3 className="font-serif-jp font-light text-xl md:text-2xl mb-6">
          {title}
        </h3>
      )}
      <Accordion.Root type="single" collapsible className="border-t border-pharma-line">
        {items.map((item, i) => (
          <Accordion.Item
            key={i}
            value={`item-${i}`}
            className="border-b border-pharma-line"
          >
            <Accordion.Header>
              <Accordion.Trigger className="group flex items-center justify-between w-full text-left py-5 gap-4">
                <span className="font-sans-jp text-[15px] flex items-start gap-3">
                  <span className="font-cormorant text-pharma-burgundy text-lg leading-none mt-0.5">
                    Q
                  </span>
                  {item.question}
                </span>
                <span className="shrink-0 text-pharma-ink-soft transition-transform duration-300 group-data-[state=open]:rotate-45">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content className="overflow-hidden data-[state=open]:animate-accordion-down data-[state=closed]:animate-accordion-up">
              <p className="font-sans-jp text-sm text-pharma-ink-soft leading-relaxed pb-5 pl-7">
                {item.answer}
              </p>
            </Accordion.Content>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </div>
  );
}
```

### `src/components/ui/Badge.tsx`

```tsx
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
```

### `src/components/ui/Button.tsx`

```tsx
import Link from "next/link";
import { ComponentPropsWithoutRef } from "react";

type Variant = "dark" | "outline" | "burgundy" | "gold" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center font-jost tracking-[0.15em] uppercase text-xs transition-all duration-300 disabled:opacity-40 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  dark: "bg-pharma-ink text-pharma-cream hover:bg-black border border-pharma-ink",
  outline:
    "bg-transparent text-pharma-ink border border-pharma-ink hover:bg-pharma-ink hover:text-pharma-cream",
  burgundy:
    "bg-pharma-burgundy text-white border border-pharma-burgundy hover:bg-[#741d2b]",
  gold: "bg-transparent text-white border border-pharma-gold hover:bg-pharma-gold hover:text-pharma-ink",
  ghost:
    "bg-transparent text-pharma-ink-soft hover:text-pharma-ink underline underline-offset-4 decoration-pharma-line",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2",
  md: "px-7 py-3.5",
  lg: "px-9 py-4",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  className?: string;
}

type ButtonAsButton = CommonProps &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };
type ButtonAsLink = CommonProps & { href: string; children: React.ReactNode };

export default function Button(props: ButtonAsButton | ButtonAsLink) {
  const {
    variant = "dark",
    size = "md",
    fullWidth = false,
    className = "",
    ...rest
  } = props;

  const cls = `${base} ${variants[variant]} ${sizes[size]} ${
    fullWidth ? "w-full" : ""
  } ${className}`;

  if ("href" in props && props.href) {
    const { href, children } = props as ButtonAsLink;
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return <button className={cls} {...(rest as ComponentPropsWithoutRef<"button">)} />;
}
```

### `src/components/ui/IngredientIcon.tsx`

```tsx
import { IngredientIconName } from "@/data/products";

interface Props {
  name: IngredientIconName;
  className?: string;
  size?: number;
}

/**
 * すべて stroke-width: 1 の細線アイコン。
 * currentColor を継承するので、親で text-color を指定して色を変える。
 */
const paths: Record<IngredientIconName, React.ReactNode> = {
  repair: (
    <>
      <path d="M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4" />
      <circle cx="12" cy="12" r="2.2" />
    </>
  ),
  moisture: (
    <path d="M12 3.5C12 3.5 5.5 10 5.5 14.5a6.5 6.5 0 0 0 13 0C18.5 10 12 3.5 12 3.5z" />
  ),
  heat: (
    <>
      <path d="M8.5 21c-2-2-2-4.5 0-6.5 1.5-1.5 1.8-3 1-4.5 2.5 1 4 3 3.5 5.5" />
      <path d="M14 21c1.6-1.4 2-3.4 1-5.2 1.8.8 3 2.6 3 4.6" />
      <path d="M9 9.5C7.5 6.5 9 4 12 3c-.8 2 0 3.4 1.5 4.6C15.6 9.2 16 12 14.5 14" />
    </>
  ),
  color: (
    <>
      <path d="M12 3a9 9 0 1 0 0 18 3 3 0 0 0 0-6 2 2 0 0 1 0-4 5 5 0 0 0 0-8z" />
      <circle cx="8.5" cy="10" r="0.6" />
      <circle cx="12" cy="7.5" r="0.6" />
      <circle cx="15.5" cy="10" r="0.6" />
    </>
  ),
  silk: (
    <path d="M3 8c3 0 3 3 6 3s3-3 6-3 3 3 6 3M3 14c3 0 3 3 6 3s3-3 6-3 3 3 6 3" />
  ),
  humidity: (
    <>
      <path d="M4 8c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2" />
      <path d="M9 14.5C9 16 8 17 8 18a2 2 0 0 0 4 0c0-1-1-2-1-3.5" opacity="0.9" />
      <path d="M16 13.5c0 1.5-1 2-1 3a1.6 1.6 0 0 0 3.2 0c0-1-1-1.5-1-3" />
    </>
  ),
  plant: (
    <>
      <path d="M12 21v-9" />
      <path d="M12 12C12 8 9 6 5 6c0 4 3 6 7 6z" />
      <path d="M12 14c0-3.5 3-5.5 7-5.5 0 3.5-3 5.5-7 5.5z" />
    </>
  ),
  capsule: (
    <>
      <rect x="3.5" y="7" width="17" height="10" rx="5" />
      <path d="M12 7v10" />
      <circle cx="7.8" cy="12" r="1" />
      <circle cx="16.2" cy="12" r="1" />
    </>
  ),
  camellia: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 9c1-2.5 3.5-2.5 4.5-1-.5 1.8-2.5 2.2-4.5 1z" />
      <path d="M15 12c2.5-1 3-3.5 1.5-4.5-1.5.8-2 2.8-1.5 4.5z" />
      <path d="M12 15c-1 2.5-3.5 2.5-4.5 1 .5-1.8 2.5-2.2 4.5-1z" />
      <path d="M9 12c-2.5 1-3 3.5-1.5 4.5 1.5-.8 2-2.8 1.5-4.5z" />
    </>
  ),
  truffle: (
    <>
      <path d="M12 5c4 0 7 3 7 6.5S16 19 12 19s-7-3-7-7.5S8 5 12 5z" />
      <circle cx="9.5" cy="10.5" r="0.5" />
      <circle cx="13" cy="9.5" r="0.5" />
      <circle cx="14.5" cy="13" r="0.5" />
      <circle cx="10" cy="14" r="0.5" />
    </>
  ),
  bounce: (
    <>
      <path d="M4 18c2-4 3-9 5-9s2.5 5 4 5 2.5-4 3.5-6" />
      <path d="M4 20h16" opacity="0.5" />
    </>
  ),
};

export default function IngredientIcon({
  name,
  className = "",
  size = 32,
}: Props) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {paths[name] ?? paths.repair}
    </svg>
  );
}
```

### `src/components/ui/ProductImage.tsx`

```tsx
import Image from "next/image";

/** 1x1 透過に近いクリーム色 blur プレースホルダー */
const BLUR =
  "data:image/gif;base64,R0lGODlhAQABAPAAAPr6+AAAACwAAAAAAQABAAACAkQBADs=";

interface Props {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * next/image ラッパー。fill レイアウト前提なので、
 * 親要素に relative と aspect 比を指定して使う。
 */
export default function ProductImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
}: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      placeholder="blur"
      blurDataURL={BLUR}
      className={`object-cover ${className}`}
    />
  );
}
```

### `src/components/ui/Reveal.tsx`

```tsx
"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export default function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
```

### `src/context/CartContext.tsx`

```tsx
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  ReactNode,
} from "react";

export type SellingPlan = "one-time" | "subscription";
export type DeliveryInterval = "1month" | "2month" | "3month";

export interface CartItem {
  handle: string;
  title: string;
  nameEn: string;
  image: string;
  unitPrice: number;
  sellingPlan: SellingPlan;
  interval?: DeliveryInterval;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  count: number;
  subtotal: number;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (index: number) => void;
  updateQuantity: (index: number, quantity: number) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "pharma21_cart_v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw =
        typeof window !== "undefined"
          ? window.localStorage.getItem(STORAGE_KEY)
          : null;
      if (raw) setItems(JSON.parse(raw));
    } catch {
      /* ignore malformed storage */
    }
    setHydrated(true);
  }, []);

  // Persist
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* storage may be unavailable */
    }
  }, [items, hydrated]);

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1) => {
      setItems((prev) => {
        const idx = prev.findIndex(
          (i) =>
            i.handle === item.handle &&
            i.sellingPlan === item.sellingPlan &&
            i.interval === item.interval
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
          return next;
        }
        return [...prev, { ...item, quantity }];
      });
      setOpen(true);
    },
    []
  );

  const removeItem = useCallback((index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const updateQuantity = useCallback((index: number, quantity: number) => {
    setItems((prev) =>
      prev
        .map((it, i) => (i === index ? { ...it, quantity } : it))
        .filter((it) => it.quantity > 0)
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const count = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        count,
        subtotal,
        addItem,
        removeItem,
        updateQuantity,
        clear,
        openCart: () => setOpen(true),
        closeCart: () => setOpen(false),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
```

### `src/data/products.ts`

```ts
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
```

### `src/data/subscriptionFAQ.ts`

```ts
export interface FAQItem {
  question: string;
  answer: string;
}

/** 商品詳細ページ (Section D) 用の代表的な4項目 */
export const productSubscriptionFAQ: FAQItem[] = [
  {
    question: "解約はいつでもできますか？",
    answer: "次回お届け予定日の3日前まで、マイページからいつでも解約いただけます。",
  },
  {
    question: "配送頻度は変更できますか？",
    answer:
      "1ヶ月ごと・2ヶ月ごと・3ヶ月ごとから、マイページでいつでも変更可能です。",
  },
  {
    question: "スキップはできますか？",
    answer: "1回ごとのスキップが可能です。使い切れないときも無駄なく続けられます。",
  },
  {
    question: "初回から割引は適用されますか？",
    answer: "はい。初回のお届けから20%OFFが適用されます。",
  },
];

/** 定期購入ページ (/subscription) 用の10項目 */
export const subscriptionFAQ: FAQItem[] = [
  ...productSubscriptionFAQ,
  {
    question: "送料はかかりますか？",
    answer: "定期購入は回数にかかわらず全国送料無料でお届けします。",
  },
  {
    question: "支払い方法は選べますか？",
    answer:
      "クレジットカード、Amazon Pay、各種キャリア決済に対応しています（Shopify 決済連携予定）。",
  },
  {
    question: "商品を組み合わせて定期購入できますか？",
    answer:
      "はい。ヘアマスク4種を自由に組み合わせて、まとめて定期便に登録いただけます。",
  },
  {
    question: "お届け日の指定はできますか？",
    answer: "初回・2回目以降ともに、ご希望のお届け日と時間帯をご指定いただけます。",
  },
  {
    question: "一時的にお休みできますか？",
    answer:
      "スキップとは別に、次回配送の「お休み（一時停止）」もマイページから設定できます。",
  },
  {
    question: "定期価格はずっと20%OFFですか？",
    answer:
      "はい。継続いただく限り、初回から通常価格の20%OFFが適用され続けます。",
  },
];
```
