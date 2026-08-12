export default function TecnologiaBanner() {
  const techs = [
    { acronym: "SMF", name: "Sealed Maintenance Free", details: "Autos particulares • Sin mantenimiento • Alta durabilidad." },
    { acronym: "EFB", name: "Enhanced Flooded Battery", details: "GLP / GNV • Start-Stop • Mayor ciclado" },
    { acronym: "AGM", name: "Absorbent Glass Mat", details: "Alta gama • Regenerativa • Máxima potencia" },
  ];

  return (
    <section className="relative overflow-hidden bg-[#1A1A1A] py-[80px]">
      <span
        className="pointer-events-none absolute right-[-50px] top-1/2 z-0 -translate-y-1/2 select-none text-[15rem] font-black italic uppercase text-[#222] max-lg:hidden"
        style={{
          fontFamily: "Purista, sans-serif",
          fontWeight: 900,
          fontStyle: "italic",
        }}
      >
        TECNOLOGÍA
      </span>

      <div className="relative z-10 mx-auto flex w-full max-w-[1245px] items-center justify-between gap-10 px-5 max-lg:flex-col max-lg:text-center">
        <div className="max-w-[500px]">
          <span
            className="font-kanit mb-[15px] block text-[20px] font-medium italic uppercase leading-[100%] text-brand max-lg:mx-auto"
          >
            CONOCE CÓMO FUNCIONA TU BATERÍA
          </span>

          <h1
            className="mb-5 text-[55px] font-bold italic uppercase leading-[100%] text-white max-lg:text-[36px]"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            LA TECNOLOGÍA QUE ELIGE DPM3
          </h1>

          <p className="font-kanit text-[15px] font-normal leading-[1.6] text-[#CDCDCD]">
            Trabajamos con tres tecnologías de batería – SMF, EFB Y AGM – cada una
            diseñada para un tipo de uso distinto. Conocer la diferencia te ayuda a
            elegir y evitar gastos innecesarios.
          </p>
        </div>

        <div className="w-full max-w-[500px] border border-[#CDCDCD] bg-[#252525] p-[30px]">
          {techs.map((t, i) => (
            <div
              key={t.acronym}
              className={`${i > 0 ? "border-t border-[#CDCDCD]" : ""} flex gap-4 py-5 first:pt-0 last:pb-0`}
            >
              <span className="font-kanit shrink-0 text-[35px] font-bold italic leading-none text-brand">{t.acronym}</span>
              <div>
                <span className="font-kanit mb-[5px] block text-[15px] font-bold leading-none text-white">{t.name}</span>
                <span className="font-kanit text-[12px] font-normal text-[#4B4F54]">{t.details}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
