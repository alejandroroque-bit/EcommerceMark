const tags = [
  "Start-Stop",
  "GLP/GNV",
  "Doble ciclado",
  "Alta recuperación",
];

export default function EfbSection() {
  return (
    <section style={{ backgroundColor: "#4B4F54" }} className="px-5 py-[50px]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 md:grid-cols-2">
        <div>
          <h1
            className="m-0 text-[60px] font-bold italic uppercase leading-[100%] max-md:text-[40px]"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
              color: "#FFFFFF",
            }}
          >
            /EFB
          </h1>
          <h2 className="mb-5 mt-[10px] text-[18px] font-extrabold uppercase text-white">
            ENHANCED FLOODED BATTERY • BATERÍA DE INUNDACIÓN MEJORADA
          </h2>
          <p className="mb-[30px] leading-[1.6] text-white">
            Batería reforzada con tecnología EFB, ideal para vehículos modernos
            con mayor consumo eléctrico o sistema Start-Stop compatible.
          </p>

          <div className="grid grid-cols-2 gap-[15px]">
            {tags.map((t) => (
              <div
                key={t}
                className="border px-[10px] py-[10px] text-center text-[14px] font-semibold text-white"
                style={{
                  borderColor: "#FFFFFF",
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                }}
              >
                {t}
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex h-[350px] flex-col justify-end overflow-hidden border border-[#ddd] bg-white p-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("/categoriabaterias/EFB.webp")`,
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
