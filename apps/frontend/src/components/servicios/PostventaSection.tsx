const features = [
  {
    icon: "comment-dots",
    title: "Seguimiento activo",
    desc: "Te contactamos días después para confirmar que todo funciona correctamente con tu batería nueva.",
  },
  {
    icon: "shield",
    title: "Gestión de garantía",
    desc: "Si algo no está bien dentro del periodo de garantía, lo resolvemos sin complicaciones ni trámites largos.",
  },
  {
    icon: "user",
    title: "Asesoría continua",
    desc: "¿Dudas sobre el mantenimiento, carga o comportamiento de tu batería? Escríbenos cuando quieras.",
  },
  {
    icon: "arrows-rotate",
    title: "Revisión futura",
    desc: "Te avisamos cuando corresponda hacer una revisión preventiva para evitar sorpresas en el camino.",
  },
];

export default function PostventaSection() {
  return (
    <section className="relative overflow-hidden bg-[#1A1A1A] px-5 py-[80px] text-center text-white">
      <div className="-skew-x-[20deg] absolute left-0 top-0 h-full w-4 bg-brand origin-top" />
      <div className="skew-x-[20deg] absolute right-0 top-0 h-full w-4 bg-brand origin-top" />

      <div className="relative z-10">
        <p
          className="mb-[10px] text-[18px] font-bold italic uppercase text-brand"
          style={{
            fontFamily: "Purista, sans-serif",
          }}
        >
          DESPUÉS DE LA VENTA
        </p>
        <h2
          className="mb-5 text-[35px] font-bold italic uppercase"
          style={{
            fontFamily: "Purista, sans-serif",
          }}
        >
          NUESTRO COMPROMISO POSTVENTA
        </h2>
        <p className="font-kanit mx-auto mb-[50px] max-w-[600px] text-[15px] font-normal leading-[1.5] text-[#A0A0A0]">
          La relación con el cliente no termina en la caja. Este es nuestro
          compromiso contigo después de cada servicio.
        </p>

        <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <article
              key={f.title}
              className="flex flex-col items-center"
            >
              <div
                className="mb-5 flex h-[80px] w-[80px] items-center justify-center rounded-full border border-[#A0A0A0] text-[30px] text-[#A0A0A0]"
                style={{ backgroundColor: "#4B4F5440" }}
              >
                {f.icon === "comment-dots" && (
                  <svg className="h-[30px] w-[30px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    <line x1="8" y1="10" x2="16" y2="10" />
                    <line x1="8" y1="14" x2="12" y2="14" />
                  </svg>
                )}
                {f.icon === "shield" && (
                  <svg className="h-[30px] w-[30px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                )}
                {f.icon === "user" && (
                  <svg className="h-[30px] w-[30px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                )}
                {f.icon === "arrows-rotate" && (
                  <svg className="h-[30px] w-[30px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M1 4v6h6M23 20v-6h-6" />
                    <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15" />
                  </svg>
                )}
              </div>
              <h4 className="mb-[15px] font-kanit text-[18px] font-medium">
                {f.title}
              </h4>
              <p className="font-kanit px-[10px] text-[12px] font-normal leading-[1.4] text-[#A0A0A0]">
                {f.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
