# BatteriesHero (Banner de inicio)

```tsx
export default function BatteriesHero() {
  return (
    <section className="relative flex min-h-[550px] items-center overflow-hidden bg-[#1a1a1a] px-5 py-12 md:px-[50px] md:py-16">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url("/fondobannerinicio.png"), repeating-linear-gradient(
            -45deg,
            rgba(255,255,255,0.02) 0px,
            rgba(255,255,255,0.02) 1px,
            transparent 1px,
            transparent 40px
          )`,
          backgroundSize: "cover, auto",
          backgroundPosition: "center, 0 0",
          backgroundRepeat: "no-repeat, repeat",
        }}
      />
      <div className="relative z-10 flex w-full max-w-[800px] flex-col items-start gap-2 ml-6 md:ml-52">
          <div className="ml-[10px] inline-block -skew-x-[20deg] bg-brand px-[25px] py-2">
            <span
              className="inline-block skew-x-[20deg] text-white"
              style={{
                fontFamily: "Kanit, sans-serif",
                fontWeight: 500,
                fontStyle: "italic",
                fontSize: 20,
              }}
            >
              Especialistas en baterías automotrices
            </span>
          </div>

          <h1
            className="my-[10px] uppercase leading-none"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
              fontSize: 55,
            }}
          >
            <span className="text-brand">POTENCIA</span>{" "}
            <span className="text-white">QUE</span>
            <br />
            <span className="mt-4 block text-white">NO TE FALLA</span>
          </h1>

          <p className="max-w-[480px] leading-[130%] text-white"
            style={{
              fontFamily: "Kanit, sans-serif",
              fontWeight: 400,
              fontStyle: "normal",
              fontSize: 22,
            }}
          >
            Baterías para todo tipo de vehículos. Instalación inmediata, garantía real y asesoría especializada en Los Olivos, Lima.
          </p>

          <div className="mb-3 mt-1 flex flex-wrap gap-5">
            <a
              href="/productos"
              className="group -skew-x-[20deg] bg-brand px-[30px] py-3 text-white transition-all duration-300 hover:bg-[#FF9D6E]"
            >
              <span
                className="inline-block skew-x-[20deg] text-sm transition-transform duration-300 md:text-base group-hover:translate-x-1"
                style={{
                  fontFamily: "Purista, sans-serif",
                  fontWeight: 700,
                  fontStyle: "italic",
                }}
              >
                VER PRODUCTOS &rarr;
              </span>
            </a>
            <a
              href="/servicios"
              className="-skew-x-[20deg] border border-white bg-transparent px-[30px] py-3 text-white transition-colors hover:border-[#FF6720] hover:text-[#FF6720]"
            >
              <span
                className="inline-block skew-x-[20deg] text-sm md:text-base"
                style={{
                  fontFamily: "Purista, sans-serif",
                  fontWeight: 700,
                  fontStyle: "italic",
                }}
              >
                VER SERVICIOS
              </span>
            </a>
          </div>

          <div className="mt-0 flex flex-wrap gap-x-10 gap-y-5">
            <div className="flex flex-col justify-center border-l-2 border-brand pl-[15px]">
              <span className="text-[25px] leading-none text-white font-kanit font-medium italic">
                +50
              </span>
              <span className="mt-1 text-[14px] text-[#b3b3b3]" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontStyle: "normal" }}>
                Modelos
              </span>
            </div>
            <div className="flex flex-col justify-center border-l-2 border-brand pl-[15px]">
              <span className="text-[25px] leading-none text-white font-kanit font-medium italic">
                12
              </span>
              <span className="mt-1 text-[14px] text-[#b3b3b3]" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontStyle: "normal" }}>
                Años de exp.
              </span>
            </div>
            <div className="flex flex-col justify-center border-l-2 border-brand pl-[15px]">
              <span className="text-[25px] leading-none text-white font-kanit font-medium italic">
                24h
              </span>
              <span className="mt-1 text-[14px] text-[#b3b3b3]" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontStyle: "normal" }}>
                Atención
              </span>
            </div>
          </div>
        </div>
    </section>
  );
}
```
