import { HeroCarousel } from "@/components/home/HeroCarousel";
import { NewArrivals } from "@/components/home/NewArrivals";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedBanner } from "@/components/home/FeaturedBanner";
import { Newsletter } from "@/components/home/Newsletter";

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroCarousel />
      <NewArrivals />
      <CategoryGrid />
      <FeaturedBanner />
      <Newsletter />
    </main>
  );
}
