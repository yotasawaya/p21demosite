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
