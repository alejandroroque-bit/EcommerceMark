export default function BlogBanner() {
  return (
    <section className="relative overflow-hidden bg-[#1A1A1A] px-10 py-[60px] max-lg:text-center">
      <span
        className="pointer-events-none absolute right-[-50px] top-1/2 z-0 -translate-y-1/2 select-none text-[15rem] font-black italic uppercase leading-none text-[#222] max-lg:hidden"
        style={{
          fontFamily: "Purista, sans-serif",
          fontWeight: 900,
          fontStyle: "italic",
        }}
      >
        BLOG
      </span>

      <div className="relative z-10 mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-[60px] lg:grid-cols-[1fr_400px]">
        <div>
          <span className="font-kanit mb-[15px] block text-[20px] font-medium italic uppercase leading-[100%] text-brand">
            CANAL EDUCATIVO
          </span>
          <h2
            className="mb-5 text-[55px] font-bold italic uppercase leading-[100%] text-white max-md:text-[36px]"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            APRENDE TODO SOBRE{" "}
            <span className="text-[#FF6720]">BATERÍAS AUTOMOTRICES</span>
          </h2>
          <p className="font-kanit mb-[30px] text-[15px] font-normal leading-[1.6] text-[#CDCDCD]">
            Respondemos al instante por WhatsApp. También puedes enviarnos un
            mensaje, llamarnos o venir directamente a nuestro local de Los
            Olivos
          </p>
          <div className="-skew-x-[15deg] inline-block bg-brand">
            <a
              href="https://youtube.com/@dpm3battery?si=FeZR1M3kD8aY0ngM"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block skew-x-[15deg] px-8 py-[12px] uppercase text-white no-underline"
              style={{
                fontFamily: "Purista, sans-serif",
                fontWeight: 700,
                fontStyle: "italic",
                fontSize: 15,
                lineHeight: "100%",
              }}
            >
              Visitar canal
            </a>
          </div>
        </div>

        <div className="border border-[#444] bg-[#252525] p-[30px]">
          <div>
            <div className="font-kanit text-[30px] font-bold italic text-brand">
              DPM3 Battery
            </div>

            {[
              { label: "Suscriptores", value: "2.43K" },
              { label: "Videos", value: "146" },
              { label: "Canal", value: "@dmp3battery" },
            ].map((s) => (
              <div
                key={s.label}
                className="flex items-center justify-between border-b border-[#444] py-[15px] last:border-none"
              >
                <span className="font-kanit text-[15px] font-bold uppercase text-[#4B4F54]">
                  {s.label}
                </span>
                <span className="font-kanit text-[25px] font-bold italic text-white">
                  {s.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
