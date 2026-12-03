import { BookingBanner } from "@/components/sections/home/BookingBanner";
import { Brands } from "@/components/sections/home/Brands";
import { Categories } from "@/components/sections/home/Categories";
import { FeaturedProducts } from "@/components/sections/home/FeaturedProducts";
import { Hero } from "@/components/sections/home/Hero";
import { Process } from "@/components/sections/home/Process";
import { Services } from "@/components/sections/home/Services";
import { Testimonials } from "@/components/sections/home/Testimonials";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Services />
      <Process />
      <Brands />
      <Testimonials />
      <BookingBanner />
    </main>
  );
}
