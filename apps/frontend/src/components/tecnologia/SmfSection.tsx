export default function SmfSection() {
  const tags = [
    "Sin mantenimiento",
    "Alta durabilidad",
    "Autos particulares",
    "Uso diario",
  ];

  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-[1245px] grid-cols-1 gap-10 px-5 py-[50px] md:grid-cols-2">
      <div>
        <h1
          className="m-0 text-[55px] font-bold italic uppercase leading-[100%] text-brand max-md:text-[40px]"
          style={{
            fontFamily: "Purista, sans-serif",
            fontWeight: 700,
            fontStyle: "italic",
          }}
        >
          /SMF
        </h1>
        <h2 className="mb-5 mt-[10px] text-[18px] font-extrabold uppercase text-[#333]">
          SEALED MAINTENANCE FREE • BATERÍA SELLADA LIBRE DE MANTENIMIENTO
        </h2>
        <p className="mb-[30px] text-[#555] leading-[1.6]">
          Baterías libre de mantenimiento para vehículos de uso diario, con
          buen arranque, estabilidad eléctrica y desempeño confiable.
        </p>

        <div className="grid grid-cols-2 gap-[15px]">
          {tags.map((t) => (
            <div
              key={t}
              className="border border-brand px-[10px] py-[10px] text-center text-[14px] font-semibold text-brand"
              style={{ backgroundColor: "rgba(255,157,110,0.15)" }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>

        <div className="relative flex h-[350px] flex-col justify-end overflow-hidden border border-[#ddd] p-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("/categoriabaterias/SMF.webp")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          />
          <a
            href="#"
            className="relative z-10 self-end -skew-x-[20deg] bg-white px-[25px] py-[10px] uppercase text-brand no-underline transition-opacity hover:opacity-80"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
              fontSize: 15,
              lineHeight: "100%",
            }}
          >
            <span className="inline-block skew-x-[20deg]">Ver productos</span>
          </a>
        </div>
      </div>
    </section>
  );
}
