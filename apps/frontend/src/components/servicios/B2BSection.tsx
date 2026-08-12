const b2bServices = [
  {
    icon: "truck",
    title: "Flotas corporativas",
    desc: "Gestión integral de baterías para vehículos de empresa. Inventario, reposición programada y atención prioritaria.",
  },
  {
    icon: "calendar-days",
    title: "Atención programada",
    desc: "Visitas técnicas periódicas para diagnóstico preventivo de toda tu flota. Evita paradas no planificadas.",
  },
  {
    icon: "medal",
    title: "Convenios comerciales",
    desc: "Precios especiales, crédito y condiciones exclusivas para empresas con volumen de compra recurrente.",
  },
  {
    icon: "headset",
    title: "Soporte técnico B2B",
    desc: "Asesoría especializada, línea directa y tiempos de respuesta garantizados para clientes empresariales.",
  },
];

export default function B2BSection() {
  return (
    <section className="bg-white px-5 py-10 md:py-10">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10">
          <p
            className="mb-[10px] text-[18px] font-bold italic uppercase leading-none text-brand"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            PARA PERSONAS Y VEHÍCULOS PARTICULARES
          </p>
          <h2
            className="mb-[15px] text-[35px] font-bold italic uppercase leading-none text-[#1A1A1A]"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            NUESTROS SERVICIOS
          </h2>
          <p className="font-kanit max-w-[700px] text-[15px] font-normal leading-[1.5] text-[#555]">
            Cada servicio está pensado para darte tranquilidad, ahorrarte tiempo
            y asegurarte de que eliges la batería correcta para tu vehículo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {b2bServices.map((s) => (
            <article
              key={s.title}
              className="flex flex-col gap-[15px] rounded-[6px] border border-[#E0E0E0] p-10"
            >
              <div className="-skew-x-[20deg] mb-[10px] flex h-[50px] w-[70px] items-center justify-center bg-brand">
                <svg
                  className="skew-x-[20deg] h-6 w-6 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {s.icon === "truck" && (
                    <>
                      <rect x="1" y="3" width="15" height="13" />
                      <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                      <circle cx="5.5" cy="18.5" r="2.5" />
                      <circle cx="18.5" cy="18.5" r="2.5" />
                    </>
                  )}
                  {s.icon === "calendar-days" && (
                    <>
                      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </>
                  )}
                  {s.icon === "medal" && (
                    <>
                      <circle cx="12" cy="8" r="6" />
                      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
                    </>
                  )}
                  {s.icon === "headset" && (
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  )}
                </svg>
              </div>
              <h3 className="m-0 font-kanit text-[22px] font-bold text-[#1A1A1A]">
                {s.title}
              </h3>
              <p className="font-kanit m-0 text-[15px] font-normal leading-[1.6] text-[#555]">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
