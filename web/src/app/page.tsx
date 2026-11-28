import { Brands } from "@/components/sections/home/Brands";
import { Categories } from "@/components/sections/home/Categories";
import { FeaturedProducts } from "@/components/sections/home/FeaturedProducts";
import { Hero } from "@/components/sections/home/Hero";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Brands />
    </main>
  );
}
