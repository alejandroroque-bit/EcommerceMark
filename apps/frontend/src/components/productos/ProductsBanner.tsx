export default function ProductsBanner() {
  return (
    <section className="relative overflow-hidden bg-[#1A1A1A] px-10 py-8 md:px-10 font-sans">
      <span
        className="pointer-events-none absolute right-[-20px] top-1/2 z-0 -translate-y-1/2 select-none text-[10rem] font-black italic uppercase text-[#222]"
        style={{
          fontFamily: "Purista, sans-serif",
          fontWeight: 900,
          fontStyle: "italic",
        }}
      >
        PRODUCTOS
      </span>

      <div className="relative z-10 max-w-[1000px] ml-6 md:ml-[136px]">
        <p
          className="mb-[10px] uppercase tracking-[1px] text-brand"
          style={{
            fontFamily: "Kanit, sans-serif",
            fontWeight: 500,
            fontStyle: "italic",
            fontSize: 16,
          }}
        >
          TODOS LOS PRODUCTOS
        </p>
         <h1
            className="text-[36px] font-black italic uppercase leading-[1.1] text-white"
          style={{
            fontFamily: "Purista, sans-serif",
            fontWeight: 800,
            fontStyle: "italic",
          }}
        >
          ENCUENTRA LA BATERÍA
          <br />
          QUE <span className="text-brand">NECESITAS</span>
        </h1>

         <div className="mt-5 flex gap-10">
          <div className="flex flex-col border-l-2 border-brand pl-2">
            <span
              className="text-white"
              style={{
                fontFamily: "Kanit, sans-serif",
                fontWeight: 500,
                fontStyle: "italic",
                fontSize: 25,
              }}
            >
              2
            </span>
            <span className="text-[#A0A0A0]" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 14 }}>Marcas</span>
          </div>
          <div className="flex flex-col border-l-2 border-brand pl-2">
            <span
              className="text-white"
              style={{
                fontFamily: "Kanit, sans-serif",
                fontWeight: 500,
                fontStyle: "italic",
                fontSize: 25,
              }}
            >
              5
            </span>
            <span className="text-[#A0A0A0]" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 14 }}>Líneas</span>
          </div>
          <div className="flex flex-col border-l-2 border-brand pl-2">
            <span
              className="text-white"
              style={{
                fontFamily: "Kanit, sans-serif",
                fontWeight: 500,
                fontStyle: "italic",
                fontSize: 25,
              }}
            >
              +50
            </span>
            <span className="text-[#A0A0A0]" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 14 }}>Productos</span>
          </div>
        </div>
      </div>
    </section>
  );
}
