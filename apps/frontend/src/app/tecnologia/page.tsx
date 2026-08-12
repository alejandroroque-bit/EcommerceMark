import TecnologiaBanner from "@/components/tecnologia/TecnologiaBanner";
import SmfSection from "@/components/tecnologia/SmfSection";
import SmfFeaturesSection from "@/components/tecnologia/SmfFeaturesSection";
import EfbSection from "@/components/tecnologia/EfbSection";
import EfbFeaturesSection from "@/components/tecnologia/EfbFeaturesSection";
import AgmSection from "@/components/tecnologia/AgmSection";
import AgmFeaturesSection from "@/components/tecnologia/AgmFeaturesSection";
import BatteryFinder from "@/components/tecnologia/BatteryFinder";
import Footer from "@/components/Footer";

export default function TecnologiaPage() {
  return (
    <>
      <TecnologiaBanner />
      <SmfSection />
      <SmfFeaturesSection />
      <EfbSection />
      <EfbFeaturesSection />
      <AgmSection />
      <AgmFeaturesSection />
      <BatteryFinder />
      <Footer />
    </>
  );
}
