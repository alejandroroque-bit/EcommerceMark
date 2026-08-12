import Image from "next/image";

const services = [
  { icon: "bolt-lightning", title: "Diagnóstico de batería", image: "/servicios/Diagnóstico de batería.webp" },
  { icon: "wrench", title: "Instalación profesional", image: "/servicios/Instalación profesional.webp" },
  { icon: "bolt", title: "Revisión eléctrica", image: "/servicios/Revisión eléctrica.webp" },
  { icon: "triangle-exclamation", title: "Mantenimiento", image: "/servicios/Mantenimiento.webp" },
  { icon: "house", title: "Atención a domicilio", image: "/servicios/Atención a domicilio.webp" },
  { icon: "user", title: "Postventa", image: "/servicios/Postventa.webp" },
];

function ServiceIcon({ icon }: { icon: string }) {
  return (
    <svg className="h-4 w-4 skew-x-[20deg] text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      {icon === "bolt-lightning" && <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />}
      {icon === "wrench" && <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />}
      {icon === "bolt" && <path d="M9 2v6H5l10 14v-6h4L9 2z" />}
      {icon === "triangle-exclamation" && <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" /><line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" /></>}
      {icon === "house" && <><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></>}
      {icon === "user" && <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>}
    </svg>
  );
}

export default function ServicesGrid() {
  return (
    <section className="bg-white px-5 py-[50px]">
      <div className="mx-auto max-w-[1200px]">
        <div className="mb-10">
          <p
            className="mb-[10px] text-[18px] font-bold italic uppercase text-brand"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            PARA PERSONAS Y VEHÍCULOS PARTICULARES
          </p>
          <h2
            className="mb-[15px] text-[35px] font-bold italic text-[#1A1A1A]"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            NUESTROS SERVICIOS
          </h2>
          <p className="font-kanit max-w-[600px] text-[15px] font-normal leading-[1.5] text-[#1E1E1E]">
            Cada servicio está pensado para darte tranquilidad, ahorrarte tiempo
            y asegurarte de que eliges la batería correcta para tu vehículo.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[25px] sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.title}
              className="relative flex aspect-[1200/992] overflow-hidden rounded-[6px] border border-[#E0E0E0]"
            >
              <Image src={s.image} alt={s.title} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <div className="relative z-10 mt-auto flex w-full items-center justify-start gap-4 px-5 py-[25px]">
                <div className="-skew-x-[20deg] flex h-[40px] w-[50px] shrink-0 items-center justify-center bg-brand">
                  <ServiceIcon icon={s.icon} />
                </div>
                <h3
                  className="text-[22px] font-bold leading-none text-white"
                  style={{
                    fontFamily: "Kanit, sans-serif",
                    fontWeight: 700,
                  }}
                >
                  {s.title}
                </h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
