import ContactBanner from "@/components/contacto/ContactBanner";
import ContactInfo from "@/components/contacto/ContactInfo";
import ContactFormCard from "@/components/contacto/ContactFormCard";
import SocialSection from "@/components/contacto/SocialSection";
import MapSection from "@/components/contacto/MapSection";
import Footer from "@/components/Footer";

export default function ContactoPage() {
  return (
    <>
      <ContactBanner />
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-5 py-10">
        <div className="flex flex-col gap-10 md:flex-row">
          <div className="flex-1">
            <ContactInfo />
          </div>
          <div className="flex-1">
            <ContactFormCard />
          </div>
          </div>
        </div>
      </section>
      <MapSection />
      <SocialSection />
      <Footer />
    </>
  );
}
