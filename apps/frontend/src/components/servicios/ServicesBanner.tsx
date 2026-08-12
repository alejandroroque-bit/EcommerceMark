export default function ServicesBanner() {
  return (
    <section className="relative overflow-hidden bg-[#1A1A1A] px-10 py-[80px] font-sans md:px-10">
      <span
        className="pointer-events-none absolute right-[-50px] top-1/2 z-0 -translate-y-1/2 select-none text-[15rem] font-black italic uppercase text-[#222] max-lg:hidden"
        style={{
          fontFamily: "Purista, sans-serif",
          fontWeight: 900,
          fontStyle: "italic",
        }}
      >
        SERVICIOS
      </span>

      <div className="relative z-10 mx-auto grid max-w-[1200px] items-center gap-10 lg:grid-cols-[1fr_350px]">
        <div>
          <p className="mb-[10px] font-kanit text-[20px] font-medium italic uppercase tracking-[1px] text-brand">
            LO QUE HACEMOS POR TU VEHÍCULO
          </p>
          <h1
            className="mb-5 text-[55px] font-bold italic uppercase leading-[1.1] text-white"
            style={{
              fontFamily: "Purista, sans-serif",
              fontStyle: "italic",
            }}
          >
            MÁS QUE VENDER <span className="text-brand">BATERÍAS</span>
          </h1>
          <p className="font-kanit mb-[30px] max-w-[600px] text-[15px] font-normal leading-[1.6] text-[#CDCDCD]">
            Diagnosticamos, asesoramos, instalamos y hacemos seguimiento. Cada
            servicio está diseñado para que tomes la mejor decisión y tu
            vehículo funcione con seguridad y confianza.
          </p>

          <div className="flex flex-col gap-[10px]">
            <div className="flex gap-[10px]">
              {["Diagnóstico completo", "Instalación profesional"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="w-fit rounded-[4px] border border-[#444] px-5 py-[10px] text-center font-kanit text-[12px] font-normal text-[#CDCDCD]"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.05)",
                    }}
                  >
                    {tag}
                  </span>
                ),
              )}
            </div>
            <div className="flex gap-[10px]">
              {[
                "Atención a domicilio en Lima",
                "Soporte B2B para flotas",
              ].map((tag) => (
                <span
                  key={tag}
                  className="w-fit rounded-[4px] border border-[#444] px-5 py-[10px] text-center text-[14px] text-white"
                  style={{
                    backgroundColor: "rgba(255,255,255,0.05)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div
          className="rounded-[6px] border border-[#444] bg-[rgba(255,255,255,0.02)] p-5 text-center"
          style={{ borderTop: "4px solid #FF6720" }}
        >
          <div className="mb-[5px] font-kanit text-[40px] font-bold italic text-brand">
            +600
          </div>
          <div className="mb-5 font-kanit text-[15px] font-medium italic text-[#A0A0A0]">Reseñas en Google</div>
          <div className="mx-auto my-5 h-px w-4/5 bg-[#444]" />
          <div className="mb-5 font-kanit text-[15px] font-medium italic text-[#A0A0A0]">
            Todas son 5.0 estrellas
          </div>
          <div className="mx-auto my-5 h-px w-4/5 bg-[#444]" />
          <div className="mb-[5px] font-kanit text-[40px] font-bold italic text-brand">
            Lima
          </div>
          <div className="font-kanit text-[15px] font-medium italic text-[#A0A0A0]">
            Metropolitana • Entrega a domicilio
          </div>
        </div>
      </div>
    </section>
  );
}
