"use client";

import Image from "next/image";
import Link from "next/link";
import { useCatalog } from "@/lib/catalog";

export default function FeaturedProducts() {
  const { featured } = useCatalog();
  const featuredProducts = featured;
  return (
    <section className="bg-white px-5 py-10 md:px-5 md:py-10">
      <div className="mx-auto flex max-w-[1050px] flex-col gap-5">
        <div className="mb-[10px] flex flex-wrap items-end justify-between gap-[15px]">
          <div className="flex flex-col gap-1">
            <span
              className="mb-1 uppercase leading-none text-brand"
              style={{
                fontFamily: "Purista, sans-serif",
                fontWeight: 700,
                fontStyle: "italic",
                fontSize: 18,
              }}
            >
              Más vendidos
            </span>
            <h2
              className="uppercase leading-none text-[#1A1A1A]"
              style={{
                fontFamily: "Purista, sans-serif",
                fontWeight: 700,
                fontStyle: "italic",
                fontSize: 35,
              }}
            >
              Productos Destacados
            </h2>
          </div>
          <a
            href="/productos"
            className="border-b-2 border-brand pb-[2px] text-[14px] uppercase text-brand no-underline transition-opacity hover:opacity-80"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            Ver productos
          </a>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => {
            const brandName = product.titleParts.brand.split(" ")[0];
            const tech = product.titleParts.brand.includes("EFB") ? "EFB" : "SMF";
            return (
            <article
              key={product.id}
              className="flex flex-col border border-[#e6e6e6] bg-white"
            >
              <div className="relative flex aspect-[1/0.85] items-center justify-center overflow-hidden bg-[#d9d9d9]">
                <Link href={`/productos/${product.id}`} className="block h-full w-full">
                  <Image src={product.images[0]} alt={product.sku} fill className="object-cover" />
                </Link>
                <div
                  className="absolute left-0 top-5 -ml-[5px] bg-brand px-[10px] py-[5px] pr-[15px]"
                  style={{ transform: "skewX(-20deg)" }}
                >
                  <span
                    className="inline-block font-kanit text-[12px] italic text-white"
                    style={{ transform: "skewX(20deg)", fontWeight: 500 }}
                  >
                    Mejor rendimiento
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-2 p-5">
                <span className="font-kanit text-[10px] font-medium uppercase text-brand">
                  {brandName === "GLOBAL" ? "GLOBAL" : "DPM 3"} &bull; {tech}
                </span>
                <h3
                  className="text-[20px] leading-[110%] text-[#1A1A1A]"
                  style={{
                    fontFamily: "Purista, sans-serif",
                    fontWeight: 700,
                  }}
                >
                  {product.sku}
                </h3>
                <p className="font-kanit text-[13px] text-[#666]">
                  {product.specs}
                </p>

                <div className="mb-[15px] mt-[5px] flex items-baseline gap-[10px]">
                  <span
                    className="text-[28px] leading-none text-[#1A1A1A]"
                    style={{
                      fontFamily: "Purista, sans-serif",
                      fontWeight: 700,
                      fontStyle: "italic",
                    }}
                  >
                    <span className="mr-[2px] text-[16px]">S/.</span>{product.price}
                  </span>
                  <span
                    className="text-[14px] leading-none text-[#b3b3b3] line-through"
                    style={{
                      fontFamily: "Purista, sans-serif",
                      fontWeight: 700,
                      fontStyle: "italic",
                    }}
                  >
                    S/. {product.oldPrice}
                  </span>
                </div>

                <a
                  href={`https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%3A%0A%0A*${encodeURIComponent(product.breadcrumbs)}*%0A*${encodeURIComponent(product.title)}*%0A*S/.%20${product.price}*`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mx-auto w-fit cursor-pointer border-2 border-[#2AA81A] bg-[#2AA81A] px-4 py-[7px] text-white no-underline transition-colors hover:border-[#2AA81A] hover:bg-[#4CDB3A]"
                  style={{ transform: "skewX(-15deg)" }}
                >
                  <span
                    className="inline-block whitespace-nowrap uppercase"
                    style={{
                      transform: "skewX(15deg)",
                      fontFamily: "Purista, sans-serif",
                      fontWeight: 700,
                      fontStyle: "italic",
                      fontSize: 13,
                    }}
                  >
                    Comprar por WhatsApp
                  </span>
                </a>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
