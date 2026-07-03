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
