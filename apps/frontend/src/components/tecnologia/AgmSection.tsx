const tags = [
  "Alta gama",
  "Regenerativa",
  "Sin derrames",
  "Máxima potencia",
];

export default function AgmSection() {
  return (
    <section style={{ backgroundColor: "#FF6720" }} className="px-5 py-[50px]">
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
            /AGM
          </h1>
          <h2 className="mb-5 mt-[10px] text-[18px] font-extrabold uppercase text-white">
            ABSORBENT GLASS MAT • BATERÍA DE FIBRA DE VIDRIO ABSORBENTE
          </h2>
          <p className="mb-[30px] leading-[1.6] text-white">
            Batería AGM con fibra de vidrio absorbente, ideal para vehículos
            premium, Start-Stop exigente y alto consumo eléctrico.
          </p>

          <div className="grid grid-cols-2 gap-[15px]">
            {tags.map((t) => (
              <div
                key={t}
                className="border px-[10px] py-[10px] text-center text-[14px] font-semibold text-white"
                style={{
                  borderColor: "#FFFFFF",
                  backgroundColor: "rgba(255, 255, 255, 0.12)",
                }}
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
              backgroundImage: `url("/categoriabaterias/AGM.webp")`,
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
