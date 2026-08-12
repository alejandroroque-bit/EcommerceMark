export default function AttentionBanner() {
  return (
    <section className="bg-white px-5 py-10">
      <div
        className="mx-auto flex max-w-[1200px] items-center justify-between gap-[30px] rounded-[6px] bg-[#1A1A1A] px-10 py-10 max-lg:flex-wrap max-lg:justify-center max-lg:text-center"
        style={{ borderLeft: "8px solid #FF6720" }}
      >
        <h2
          className="m-0 shrink-0 text-[35px] font-bold italic uppercase text-white"
          style={{
            fontFamily: "Purista, sans-serif",
          }}
        >
          ¿A QUIÉNES ATENDEMOS?
        </h2>

        <div className="flex flex-col gap-[10px]">
          <div className="flex flex-wrap gap-[10px]">
            {["Talleres mecánicos", "Empresas de transporte", "Flotas de reparto"].map((tag) => (
              <span
                key={tag}
                className="cursor-default rounded-[4px] border border-[#444] bg-[#2D2D2D] px-8 py-[6px] font-kanit text-[12px] font-normal text-[#ccc] transition-colors hover:border-brand hover:text-white"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-[10px]">
            {["Concesionarias", "Negocios con unidades móviles"].map((tag) => (
              <span
                key={tag}
                className="cursor-default rounded-[4px] border border-[#444] bg-[#2D2D2D] px-8 py-[6px] font-kanit text-[12px] font-normal text-[#ccc] transition-colors hover:border-brand hover:text-white"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
