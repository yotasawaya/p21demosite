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
