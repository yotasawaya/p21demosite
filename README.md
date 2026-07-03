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
