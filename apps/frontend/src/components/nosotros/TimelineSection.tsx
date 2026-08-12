const timeline = [
  {
    phase: "Inicio",
    title: "Primeros pasos en Los Olivos",
    desc: "Abrimos nuestro primer local en Av. Angélica Gamarra con una visión clara: diagnóstico técnico antes que venta.",
    future: false,
  },
  {
    phase: "Crecimiento",
    title: "Expansión de catálogo",
    desc: "Incorporamos la línea EFB para vehículos GLP/GNV y Start-Stop, respondiendo a la realidad del parque automotor limeño.",
    future: false,
  },
  {
    phase: "Digital",
    title: "Presencia en redes sociales",
    desc: "Lanzamos nuestros canales en TikTok, YouTube, Instagram y Facebook para educar a los conductores sobre baterías automotrices.",
    future: false,
  },
  {
    phase: "Hoy",
    title: "Referentes en redes sociales",
    desc: "Más de 600 reseñas en Google, dos marcas propias, servicio a domicilio y atención B2B para flotas corporativas en Lima Metropolitana.",
    future: false,
  },
  {
    phase: "Próximo",
    title: "Expansión regional",
    desc: "Nuevos locales y atención a empresas en más regiones del Perú.",
    future: true,
  },
];

export default function TimelineSection() {
  const active = timeline.filter((i) => !i.future);
  const future = timeline.filter((i) => i.future);

  return (
    <div className="max-w-[800px]">
      <h2
        className="mb-10 text-[18px] font-bold italic uppercase leading-[100%] text-brand"
        style={{
          fontFamily: "Purista, sans-serif",
          fontWeight: 700,
          fontStyle: "italic",
        }}
      >
        RECORRIDO
      </h2>

      <div className="space-y-10">
        <div className="relative">
          <div className="absolute left-[15px] top-0 h-full w-[2px] bg-brand" />

          <div className="space-y-10">
            {active.map((item) => (
              <div key={item.phase} className="relative flex">
                <div className="absolute left-[9px] top-0 z-10 h-3 w-3 rounded-full border-3 border-brand bg-white" />
                <div className="ml-10">
                  <span
                    className="mb-[5px] block text-[12px] font-bold italic uppercase leading-[100%] text-brand"
                    style={{
                      fontFamily: "Purista, sans-serif",
                      fontWeight: 700,
                      fontStyle: "italic",
                    }}
                  >
                    {item.phase}
                  </span>
                  <div
                    className="mb-2 text-[#333]"
                    style={{ fontFamily: "Kanit, sans-serif", fontWeight: 700, fontSize: 15 }}
                  >
                    {item.title}
                  </div>
                  <div
                    className="leading-[1.5] text-[#333]"
                    style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 15 }}
                  >
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {future.map((item) => (
          <div key={item.phase} className="relative flex opacity-50">
            <div className="absolute left-[9px] top-0 z-10 h-3 w-3 rounded-full border-3 border-[#ccc] bg-white" />
            <div className="ml-10">
              <span
                className="mb-[5px] block text-[12px] font-bold italic uppercase leading-[100%] text-brand"
                style={{
                  fontFamily: "Purista, sans-serif",
                  fontWeight: 700,
                  fontStyle: "italic",
                }}
              >
                {item.phase}
              </span>
              <div
                className="mb-2 text-[#333]"
                style={{ fontFamily: "Kanit, sans-serif", fontWeight: 700, fontSize: 15 }}
              >
                {item.title}
              </div>
              <div
                className="leading-[1.5] text-[#333]"
                style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 15 }}
              >
                {item.desc}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
