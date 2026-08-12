export default function ContactBanner() {
  return (
    <section className="relative overflow-hidden bg-[#1A1A1A] px-10 py-[80px] font-sans md:px-10">
      <span
        className="pointer-events-none absolute right-[-20px] top-1/2 z-0 -translate-y-1/2 select-none text-[14rem] font-black italic uppercase text-[#222] max-md:hidden"
        style={{
          fontFamily: "Purista, sans-serif",
          fontWeight: 900,
          fontStyle: "italic",
          letterSpacing: "-5px",
        }}
      >
        CONTACTO
      </span>

      <div className="relative z-10 ml-[145px] max-w-[800px]">
        <span className="mb-[10px] block font-kanit text-[20px] font-medium italic uppercase tracking-[1px] text-brand">
          ESTAMOS PARA AYUDARTE
        </span>
        <h1
          className="m-0 mb-5 text-[55px] font-bold italic uppercase leading-[1.1] text-white max-md:text-[32px]"
          style={{
            fontFamily: "Purista, sans-serif",
          }}
        >
          ESCRIBENOS O <span className="text-brand">VISÍTANOS</span>
        </h1>
        <p className="font-kanit max-w-[500px] text-[15px] font-normal leading-[1.5] text-[#A0A0A0]">
          Respondemos al instante por WhatsApp. También puedes enviarnos un
          mensaje, llamarnos o venir directamente a nuestro local de Los Olivos
        </p>
      </div>
    </section>
  );
}
