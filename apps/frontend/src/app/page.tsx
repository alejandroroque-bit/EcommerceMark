import BatteriesHero from "@/components/BatteriesHero";
import DeliveryBanner from "@/components/DeliveryBanner";
import BatteryFinder from "@/components/BatteryFinder";
import FeaturedProducts from "@/components/FeaturedProducts";
import ProductCategories from "@/components/ProductCategories";
import BrandComparison from "@/components/BrandComparison";
import HomeContact from "@/components/HomeContact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <BatteriesHero />
      <DeliveryBanner />
      <BatteryFinder />
      <FeaturedProducts />
      <ProductCategories />
      <BrandComparison />
      <HomeContact />
      <Footer />
    </>
  );
}
