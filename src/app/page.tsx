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
