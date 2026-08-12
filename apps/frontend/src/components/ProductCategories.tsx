import Image from "next/image";

const categories = [
  {
    badge: "SMF",
    title: "Tecnología SMF",
    desc: "Sealed Maintenance Free. Sin mantenimiento, alta vida útil. Ideal para autos particulares y GLP/GNV.",
  },
  {
    badge: "EFB",
    title: "Tecnología EFB",
    desc: "Sealed Maintenance Free. Sin mantenimiento, alta vida útil. Ideal para autos particulares y GLP/GNV.",
  },
  {
    badge: "AGM",
    title: "Tecnología AGM",
    desc: "Sealed Maintenance Free. Sin mantenimiento, alta vida útil. Ideal para autos particulares y GLP/GNV.",
  },
];

export default function ProductCategories() {
  return (
    <section style={{ backgroundColor: "#F2F2F2" }}>
      <div className="mx-auto max-w-[1080px] px-5 py-[50px] md:px-5">
        <div className="mb-[35px] flex flex-wrap items-end justify-between gap-[15px]">
          <div className="flex flex-col">
            <span
              className="text-[14px] uppercase tracking-[0.5px] text-brand"
              style={{
                fontFamily: "Purista, sans-serif",
                fontWeight: 700,
                fontStyle: "italic",
              }}
            >
              Por tecnología
            </span>
            <h2
              className="mt-[5px] text-[30px] uppercase leading-none text-[#1A1A1A]"
              style={{
                fontFamily: "Purista, sans-serif",
                fontWeight: 700,
                fontStyle: "italic",
              }}
            >
              Categorías de Baterías
            </h2>
          </div>
          <a
            href="#"
            className="border-b-2 border-brand pb-[2px] text-[14px] uppercase text-brand no-underline transition-opacity hover:opacity-80"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            Conocer más
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <article
              key={cat.badge}
              className="flex flex-col border border-[#D1D1D1] bg-white"
            >
              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-[#3F4245]">
                <Image src={`/categoriabaterias/${cat.badge}.webp`} alt={cat.badge} fill sizes="(max-width: 1080px) 100vw, 33vw" className="object-contain" />
                <div
                  className="absolute top-5 flex items-center justify-center"
                  style={{ transform: "skewX(-20deg)", right: "15px", width: 62, height: 30, backgroundColor: "#FF6720" }}
                >
                  <span
                    className="inline-block uppercase leading-none text-white"
                    style={{
                      transform: "skewX(20deg)",
                      fontFamily: "Purista, sans-serif",
                      fontWeight: 700,
                      fontStyle: "italic",
                      fontSize: 12,
                    }}
                  >
                    {cat.badge}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-start gap-3 p-[25px]">
                <h3
                  className="uppercase text-[#1A1A1A]"
                  style={{
                    fontFamily: "Kanit, sans-serif",
                    fontWeight: 500,
                    fontStyle: "normal",
                    fontSize: 22,
                  }}
                >
                  {cat.title}
                </h3>
                <p
                  className="leading-[140%] text-[#555]"
                  style={{
                    fontFamily: "Kanit, sans-serif",
                    fontWeight: 400,
                    fontStyle: "normal",
                    fontSize: 15,
                  }}
                >
                  {cat.desc}
                </p>
                <a
                  href="/productos"
                  className="mt-[10px] border-b-2 border-brand pb-[2px] text-[13px] uppercase text-brand no-underline transition-opacity hover:opacity-80"
                  style={{
                    fontFamily: "Purista, sans-serif",
                    fontWeight: 700,
                    fontStyle: "italic",
                  }}
                >
                  Ver productos
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
