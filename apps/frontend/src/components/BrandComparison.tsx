import Image from "next/image";

const dpm3Products = [
  { name: "DPM3 SMF DW-60H", specs: "SMF • 12V • 60Ah • 530A CCA", price: 520 },
  { name: "DPM3 SMF DF-50", specs: "SMF • 12V • 50Ah • 460A CCA", price: 410 },
  { name: "DPM3 EFB DS-70", specs: "EFB • 12V • 68Ah • 580A CCA", price: 630 },
];

const globalProducts = [
  { name: "GLOBAL EFB L1", specs: "EFB • 12V • 50Ah • 500A CCA", price: 580 },
  { name: "GLOBAL EFB 65 L2", specs: "EFB • 12V • 65Ah • 620A CCA", price: 650 },
  { name: "GLOBAL EFB HS-Q85L", specs: "EFB • 12V • 73Ah • 660A CCA", price: 700 },
];

export default function BrandComparison() {
  return (
    <section className="bg-[#0d0d0d] px-5 py-10 md:px-5 md:py-10">
      <div className="mx-auto max-w-[900px]">
        <div className="mb-10 text-center">
          <span
            className="text-[16px] uppercase text-brand"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            Nuestras Marcas
          </span>
          <h1
            className="mt-[5px] text-[36px] uppercase text-white"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            DPM3 Y GLOBAL
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* DPM3 Column */}
          <div className="flex flex-col gap-5 rounded-[5px] border border-[#333] bg-[#1A1A1A] p-4">
            <div className="flex items-center justify-between pb-5">
              <div className="-skew-x-[20deg] bg-brand px-[30px] py-2">
                <span
                  className="inline-block skew-x-[20deg] text-[24px] uppercase text-white"
                  style={{
                    fontFamily: "Purista, sans-serif",
                    fontWeight: 700,
                    fontStyle: "italic",
                  }}
                >
                  DPM3
                </span>
              </div>
              <span
                className="font-kanit"
                style={{
                  fontSize: 15,
                  fontWeight: 400,
                  fontStyle: "normal",
                  color: "#4B4F54",
                }}
              >
                2 líneas • SMF + EFB
              </span>
            </div>

            <div className="relative flex aspect-[497/375] w-full items-center justify-center overflow-hidden bg-[#3F4245]">
              <Image src="/marcas/DPM3.webp" alt="DPM3" fill sizes="(max-width: 900px) 100vw, 50vw" className="object-cover" />
            </div>

            <a
              href="/productos"
              className="ml-auto block w-fit border-b border-brand pb-[2px] uppercase text-brand no-underline"
              style={{
                fontFamily: "Purista, sans-serif",
                fontWeight: 700,
                fontStyle: "italic",
                fontSize: 15,
              }}
            >
              Ver productos
            </a>

            {dpm3Products.map((product) => (
              <div
                key={product.name}
                className="flex items-center gap-4 rounded-[5px] border-2 border-[#4A4F54] bg-[#252525] p-[10px] transition-colors hover:bg-[#0D0E10]"
              >
                <div className="flex-1">
                  <h4
                    className="text-[18px] text-brand"
                    style={{
                      fontFamily: "Purista, sans-serif",
                      fontWeight: 700,
                      fontStyle: "italic",
                    }}
                  >
                    {product.name}
                  </h4>
                  <p className="font-kanit text-[15px] text-[#4B4F54]">
                    {product.specs}
                  </p>
                </div>
                <div
                  className="flex items-center gap-[10px] text-[24px] text-white"
                  style={{
                    fontFamily: "Purista, sans-serif",
                    fontWeight: 700,
                    fontStyle: "italic",
                  }}
                >
                  S/. {product.price}
                  <a
                    href="https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%20los%20productos%20que%20tienen."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-skew-x-[15deg] inline-block px-2.5 py-1.5 text-[20px] text-[#2AA81A] no-underline transition-all hover:bg-[#2AA81A] hover:text-white"
                  >
                    <svg
                      className="skew-x-[15deg]"
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* GLOBAL Column */}
          <div className="flex flex-col gap-5 rounded-[5px] border border-[#333] bg-[#1A1A1A] p-4">
            <div className="flex items-center justify-between pb-5">
              <div className="-skew-x-[20deg] bg-[#437CB3] px-[30px] py-2">
                <span
                  className="inline-block skew-x-[20deg] text-[24px] uppercase text-white"
                  style={{
                    fontFamily: "Purista, sans-serif",
                    fontWeight: 700,
                    fontStyle: "italic",
                  }}
                >
                  GLOBAL
                </span>
              </div>
              <span
                className="font-kanit"
                style={{
                  fontSize: 15,
                  fontWeight: 400,
                  fontStyle: "normal",
                  color: "#4B4F54",
                }}
              >
                3 líneas • SMF + EFB + AGM
              </span>
            </div>

            <div className="relative flex aspect-[497/375] w-full items-center justify-center overflow-hidden bg-[#3F4245]">
              <Image src="/marcas/GLOBAL.webp" alt="GLOBAL" fill sizes="(max-width: 900px) 100vw, 50vw" className="object-cover" />
            </div>

            <a
              href="/productos"
              className="ml-auto block w-fit border-b border-brand pb-[2px] uppercase text-brand no-underline"
              style={{
                fontFamily: "Purista, sans-serif",
                fontWeight: 700,
                fontStyle: "italic",
                fontSize: 15,
              }}
            >
              Ver productos
            </a>

            {globalProducts.map((product) => (
              <div
                key={product.name}
                className="flex items-center gap-4 rounded-[5px] border-2 border-[#4A4F54] bg-[#252525] p-[10px] transition-colors hover:bg-[#0D0E10]"
              >
                <div className="flex-1">
                  <h4
                    className="text-[18px] text-[#437CB3]"
                    style={{
                      fontFamily: "Purista, sans-serif",
                      fontWeight: 700,
                      fontStyle: "italic",
                    }}
                  >
                    {product.name}
                  </h4>
                  <p className="font-kanit text-[15px] text-[#4B4F54]">
                    {product.specs}
                  </p>
                </div>
                <div
                  className="flex items-center gap-[10px] text-[24px] text-white"
                  style={{
                    fontFamily: "Purista, sans-serif",
                    fontWeight: 700,
                    fontStyle: "italic",
                  }}
                >
                  S/. {product.price}
                  <a
                    href="https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%20los%20productos%20que%20tienen."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-skew-x-[15deg] inline-block px-2.5 py-1.5 text-[20px] text-[#2AA81A] no-underline transition-all hover:bg-[#2AA81A] hover:text-white"
                  >
                    <svg
                      className="skew-x-[15deg]"
                      xmlns="http://www.w3.org/2000/svg"
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
