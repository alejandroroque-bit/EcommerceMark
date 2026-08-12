export default function NosotrosBanner() {
  return (
    <section className="relative overflow-hidden bg-[#1A1A1A] px-10 py-[80px] max-md:px-5 max-md:py-10">
      <span
        className="pointer-events-none absolute right-[-20px] top-1/2 z-0 -translate-y-1/2 select-none text-[14rem] font-black italic uppercase leading-none text-[#222] max-md:hidden"
        style={{
          fontFamily: "Purista, sans-serif",
          fontWeight: 900,
          fontStyle: "italic",
        }}
      >
        NOSOTROS
      </span>

      <div className="relative z-10 max-w-[800px] ml-6 md:ml-36">
        <span
          className="mb-[15px] block uppercase tracking-[1px] text-brand"
          style={{
            fontFamily: "Kanit, sans-serif",
            fontWeight: 500,
            fontStyle: "italic",
            fontSize: 20,
          }}
        >
          QUIENES SOMOS
        </span>

        <h1
          className="m-0 mb-5 text-[48px] font-extrabold italic uppercase leading-[1.1] text-white max-md:text-[32px]"
          style={{
            fontFamily: "Purista, sans-serif",
            fontWeight: 800,
            fontStyle: "italic",
          }}
        >
          <span className="text-brand">ESPECIALISTAS</span> QUE{" "}
          <span className="text-brand">AMAN</span> LO QUE HACEN
        </h1>

        <p
          className="max-w-[800px] leading-[1.6] text-[#A0A0A0]"
          style={{
            fontFamily: "Kanit, sans-serif",
            fontWeight: 400,
            fontStyle: "normal",
            fontSize: 15,
          }}
        >
          No solo vendemos baterías: Diagnosticamos, asesoramos e instalamos la
          batería correcta para que tu vehículo funcione con seguridad y
          confianza. Cada cliente que llega a nosotros recibe atención honesta,
          sin presiones y con respaldo de más de 600 reseñas positivas en
          Google.
        </p>
      </div>
    </section>
  );
}
