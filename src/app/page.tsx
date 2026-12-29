import { HeroSection } from "@/components/home/HeroSection";
import { BrandIntroduction } from "@/components/home/BrandIntroduction";
import { ShopByCategory } from "@/components/home/ShopByCategory";
import { TrustAssurance } from "@/components/home/TrustAssurance";
import { FeaturedEditorialCollections } from "@/components/home/FeaturedEditorialCollections";
import { InstagramShowcase } from "@/components/home/InstagramShowcase";
import { CustomerReviews } from "@/components/home/CustomerReviews";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ShopByCategory />
      <TrustAssurance />
      <BrandIntroduction />
      <FeaturedEditorialCollections />
      <InstagramShowcase />
      <CustomerReviews />
    </>
  );
}
