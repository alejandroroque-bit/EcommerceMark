import NosotrosBanner from "@/components/nosotros/NosotrosBanner";
import HistorySection from "@/components/nosotros/HistorySection";
import TimelineSection from "@/components/nosotros/TimelineSection";
import MissionVisionSection from "@/components/nosotros/MissionVisionSection";
import TeamSection from "@/components/nosotros/TeamSection";
import FacilitiesSection from "@/components/nosotros/FacilitiesSection";
import LocationContact from "@/components/nosotros/LocationContact";
import Footer from "@/components/Footer";

export default function NosotrosPage() {
  return (
    <>
      <NosotrosBanner />
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-5 py-10">
          <div className="flex flex-col gap-10 md:flex-row">
            <div className="flex-1">
              <HistorySection />
            </div>
            <div className="flex-1">
              <TimelineSection />
            </div>
          </div>
        </div>
      </section>
      <MissionVisionSection />
      <TeamSection />
      <section className="bg-white px-5">
        <div className="mx-auto max-w-[1200px] py-10">
          <span
            className="mb-[10px] block text-[18px] font-bold italic uppercase leading-[100%] text-brand"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            Dónde estamos
          </span>
          <h2
            className="mb-[30px] text-[35px] font-bold italic uppercase leading-[100%] text-black"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            Nuestro local e instalaciones
          </h2>
          <div className="flex flex-col gap-10 md:flex-row">
            <div className="flex-1">
              <FacilitiesSection />
            </div>
            <div className="flex-1">
              <LocationContact />
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
