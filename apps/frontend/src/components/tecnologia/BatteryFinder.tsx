import BatterySearchForm from "../BatterySearchForm";

const expertLink = (
  <a
    href="https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%20los%20productos%20que%20tienen."
    target="_blank"
    rel="noopener noreferrer"
    className="-skew-x-[20deg] inline-block border border-white bg-transparent px-[30px] py-3 text-white no-underline transition-colors hover:border-[#FF6720] hover:text-[#FF6720]"
  >
    <span
      className="inline-block skew-x-[20deg] text-sm uppercase md:text-base"
      style={{
        fontFamily: "Purista, sans-serif",
        fontWeight: 700,
        fontStyle: "italic",
      }}
    >
      HABLAR CON UN EXPERTO
    </span>
  </a>
);

export default function BatteryFinder() {
  return (
    <section style={{ backgroundColor: "#FF6720" }} className="px-5 pt-4 pb-16 md:px-5 md:pt-2 md:pb-20">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-[25px] rounded-[15px] bg-[#1E1E1E] px-5 py-10 md:px-[50px] md:py-10">
        <h2
          className="text-center text-[25px] uppercase leading-none text-brand"
          style={{
            fontFamily: "Purista, sans-serif",
            fontWeight: 700,
            fontStyle: "italic",
          }}
        >
          ENCUENTRA TU BATERÍA
        </h2>

        <BatterySearchForm actionSlot={expertLink} />

        <p className="mt-[5px] text-center font-kanit text-sm text-[#ccc]">
          ¿No encuentras tu modelo?
          <a
            href="https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%20los%20productos%20que%20tienen."
            target="_blank"
            rel="noopener noreferrer"
            className="ml-[5px] text-[#FF9D6E] no-underline transition-opacity hover:opacity-80 hover:underline"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 500,
              fontStyle: "normal",
            }}
          >
            Asesórate por WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
