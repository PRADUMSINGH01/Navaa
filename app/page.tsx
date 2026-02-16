import { HeroCarousel } from "@/components/home/HeroCarousel";

import { CategoryGrid } from "@/components/home/CategoryGrid";
import { FeaturedBanner } from "@/components/home/FeaturedBanner";
import { Newsletter } from "@/components/home/Newsletter";
import { getProducts } from "@/app/actions/get-products";
import { ProductShowcase } from "@/components/home/ProductShowcase";

export const revalidate = 3600;

export default async function Home() {
  const [newArrivalsData, bottomWearData, officeWearData] = await Promise.all([
    getProducts(null, 8, { sort: "newest" }),
    getProducts(null, 8, { category: ["Bottom Wear", "bottom-wear", "Bottoms", "Pants", "Palazzos", "Skirts", "Salwar"] }),
    getProducts(null, 8, { tags: ["Office Wear", "office-wear", "Formal", "Work Wear", "Daily Wear", "Kurta Set", "Kurti"] })
  ]);

  return (
    <main className="min-h-screen bg-[#fefcfa]">
      <HeroCarousel />


      <ProductShowcase
        title="New Arrivals"
        subtitle="Fresh from the loom, crafted for elegance."
        products={newArrivalsData.products}
        badgeText="Just Launched"
        viewAllLink="/shop?sort=newest"
      />

      <CategoryGrid />

      <ProductShowcase
        title="Bottom Wear Edit"
        subtitle="The perfect pair for every Kurti."
        products={bottomWearData.products}
        badgeText="Essential Comfort"
        viewAllLink="/shop?category=bottom-wear"
      />

      <FeaturedBanner />

      <ProductShowcase
        title="Office Elegance"
        subtitle="Professional styles that make a statement."
        products={officeWearData.products}
        badgeText="Workwear"
        viewAllLink="/shop?tags=Office%20Wear"
      />

      <Newsletter />
    </main>
  );
}
