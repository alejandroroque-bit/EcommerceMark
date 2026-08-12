import ServicesBanner from "@/components/servicios/ServicesBanner";
import ServicesGrid from "@/components/servicios/ServicesGrid";
import PostventaSection from "@/components/servicios/PostventaSection";
import B2BSection from "@/components/servicios/B2BSection";
import AttentionBanner from "@/components/servicios/AttentionBanner";
import ContactSection from "@/components/servicios/ContactSection";
import Footer from "@/components/Footer";

export default function ServiciosPage() {
  return (
    <>
      <ServicesBanner />
      <ServicesGrid />
      <PostventaSection />
      <B2BSection />
      <AttentionBanner />
      <ContactSection />
      <Footer />
    </>
  );
}
