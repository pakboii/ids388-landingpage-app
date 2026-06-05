import { Faq } from "@/components/sections/faq/Faq";
import { Features } from "@/components/sections/features/Features";
import { Footer } from "@/components/sections/footer/Footer";
import { Hero } from "@/components/sections/hero/Hero";
import { ProductShowcase } from "@/components/sections/showcase/ProductShowcase";
import { Statistics } from "@/components/sections/statistics/Statistics";
import { Testimonials } from "@/components/sections/testimonials/Testimonials";
import { RegisterSection } from "@/components/sections/register/RegisterSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-red-500/20 focus:px-4 focus:py-2 focus:text-white"
      >
        Lewati ke konten utama
      </a>

      <main id="main">
        <Hero />
        <Features />
        <Statistics />
        <ProductShowcase />
        <Testimonials />
        <Faq />
        <RegisterSection />
      </main>

      <Footer />
    </div>
  );
}

