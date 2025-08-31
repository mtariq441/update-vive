import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import DifferentiatorCards from "@/components/differentiator-cards";
import PopularCategories from "@/components/popular-categories";
import BestSellers from "@/components/best-sellers";
import Testimonials from "@/components/testimonials";
import PartnerLogos from "@/components/partner-logos";
import PricingSection from "@/components/pricing-section";
import NewsletterSignup from "@/components/newsletter-signup";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <HeroSection />
        <DifferentiatorCards />
        <PopularCategories />
        <BestSellers />
        <Testimonials />
        <PartnerLogos />
        <PricingSection />
        <NewsletterSignup />
      </main>
      <Footer />
    </div>
  );
}
