"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useCatalog } from "@/lib/catalog";
import Footer from "@/components/Footer";

export default function ProductoPage() {
  const params = useParams();
  const id = params.id as string;
  const { products } = useCatalog();
  const product = products.find((p) => p.id === Number(id));

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1200px] px-5 py-20 text-center">
        <h1 className="text-3xl font-bold text-[#FF6720]">Producto no encontrado</h1>
      </div>
    );
  }

  return (
    <>
    <div className="bg-white">
      <div className="mx-auto max-w-[1200px] px-5 py-10">
      <div className="flex flex-col gap-8 lg:flex-row">
        {/* Left: Gallery */}
        <div className="w-full lg:w-1/2">
          <div className="relative mb-5">
            <img
              src={product.images[selectedImage]}
              alt={product.sku}
              className="w-full"
            />
            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center bg-white/80 text-[#555] transition-colors hover:bg-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
              </svg>
            </button>
          </div>

          <div className="grid grid-cols-5 gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                onClick={() => setSelectedImage(i)}
                className={`border ${
                  i === selectedImage ? "border-[#FF6720]" : "border-[#e0e0e0]"
                }`}
              >
                <img src={img} alt={`Vista ${i + 1}`} className="w-full" />
              </button>
            ))}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="w-full lg:w-1/2">
          <p className="mb-4 text-sm text-[#777]">{product.breadcrumbs}</p>

          <h1
            className="mb-5 text-[40px] font-bold italic uppercase leading-tight"
            style={{ fontFamily: "Purista, sans-serif" }}
          >
            <span className="text-[#FF6720]">{product.titleParts.brand}</span>{" "}
            <span className="text-[#1E1E1E]">{product.titleParts.model}</span>
          </h1>

          <p
            className="mb-5 leading-relaxed text-[#1E1E1E]"
            style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 15 }}
          >
            {product.description}
          </p>

          <div className="mb-6 flex items-baseline gap-4">
            <span
              className="text-[45px] font-bold italic leading-none text-[#1E1E1E]"
              style={{ fontFamily: "Purista, sans-serif" }}
            >
              S/. {product.price}
            </span>
            <span
              className="text-[20px] italic leading-none text-[#CDCDCD] line-through"
              style={{ fontFamily: "Purista, sans-serif", fontWeight: 500 }}
            >
              S/. {product.oldPrice}
            </span>
          </div>

          <div className="mb-6 flex flex-wrap gap-2">
            {product.badges.map((badge) => (
              <span
                key={badge}
                className="rounded border border-[#ccc] px-3 py-2 text-[12px] text-[#4B4F54]"
                style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}
              >
                {badge}
              </span>
            ))}
          </div>

          <div
            className="mb-8 rounded border border-[#c8e6c9] bg-[#e6f7ef] p-5 text-[14px] font-bold text-[#2e7d32]"
            style={{ fontFamily: "Kanit, sans-serif" }}
          >
            <p className="mb-2">
              • Entrega en Lima Metropolitana: Mismo día o siguiente hábil.
            </p>
            <p>
              • Recojo en tienda: Agendada o previa cita en Av. Angélica Gamarra 487, Los Olivos
            </p>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex shrink-0 items-center gap-3">
              <span
                className="text-[15px] font-bold italic text-[#4B4F54] whitespace-nowrap"
                style={{ fontFamily: "Purista, sans-serif" }}
              >
                CANTIDAD:
              </span>
              <div className="flex border border-[#ccc]">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="cursor-pointer border-none bg-[#eee] px-3 py-2 text-[15px] font-bold italic text-[#4B4F54]"
                  style={{ fontFamily: "Purista, sans-serif" }}
                >
                  -
                </button>
                <input
                  type="text"
                  value={quantity}
                  readOnly
                  className="w-[50px] border-none text-center text-[15px] font-bold italic text-[#4B4F54]"
                  style={{ fontFamily: "Purista, sans-serif" }}
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="cursor-pointer border-none bg-[#eee] px-3 py-2 text-[15px] font-bold italic text-[#4B4F54]"
                  style={{ fontFamily: "Purista, sans-serif" }}
                >
                  +
                </button>
              </div>
            </div>
            <a
              href={`https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%3A%0A%0A*${encodeURIComponent(product.breadcrumbs)}*%0A*${encodeURIComponent(product.title)}*%0A*S/.%20${product.price}*%0A*Cantidad%3A%20${quantity}*`}
              target="_blank"
              rel="noopener noreferrer"
              className="-skew-x-[15deg] flex-1 bg-[#2AA81A] px-6 py-3 text-center text-[15px] font-bold italic uppercase text-white no-underline"
              style={{ fontFamily: "Purista, sans-serif" }}
            >
              <span className="inline-block skew-x-[15deg]">
                Comprar por WhatsApp
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
    </div>

      {product.specsGroups && (
        <section className="bg-[#F2F2F2]">
          <div className="mx-auto max-w-[1200px] px-5 py-16">
            <h2
              className="mb-3 text-[20px] text-[#888]"
              style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}
            >
              Especificaciones
            </h2>
            <hr className="mb-10 border-t border-[#ccc]" />

            <div className="flex flex-col gap-8 lg:flex-row">
              <div className="w-full lg:w-1/2">
                <table className="w-full border border-[#ccc]">
                  <tbody>
                    {product.specsGroups.map((group, gi) => (
                      <React.Fragment key={group.group}>
                        {gi > 0 && (
                          <tr>
                            <td colSpan={2} className="p-0" style={{ background: "#bbb", height: 2 }} />
                          </tr>
                        )}
                        <tr>
                          <td
                            colSpan={2}
                            className="bg-[#222] px-4 py-2.5 text-[15px] font-bold italic uppercase text-[#FF6720]"
                            style={{ fontFamily: "Purista, sans-serif" }}
                          >
                            {group.group}
                          </td>
                        </tr>
                        {group.rows.map((row) => (
                          <tr key={row.label} className="even:bg-[#f9f9f9]">
                            <td className="w-[60%] border-b border-[#ccc] px-4 py-3 font-semibold text-[#333]">
                              {row.label}
                            </td>
                            <td className="border-b border-[#ccc] px-4 py-3 text-[#333]">
                              {row.value}
                            </td>
                          </tr>
                        ))}
                      </React.Fragment>
                    ))}
                  </tbody>
                </table>

                {product.pdfUrl && (
                <a
                  href={product.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="-skew-x-[10deg] mt-6 inline-block bg-[#FF6720] px-6 py-3 text-[15px] font-bold italic uppercase text-white no-underline"
                  style={{ fontFamily: "Purista, sans-serif" }}
                >
                  <span className="inline-block skew-x-[10deg]">
                    Descargar ficha técnica (PDF)
                  </span>
                </a>
                )}
              </div>

              <div className="w-full lg:w-1/2">
                <img
                  src={product.specsImage ?? product.images[0]}
                  alt={product.sku}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {(() => {
        const brand = product.titleParts.brand.split(" ")[0];
        const tech = product.titleParts.brand.includes("AGM") ? "AGM" : product.titleParts.brand.includes("EFB") ? "EFB" : "SMF";
        const related = products
          .filter((p) => p.id !== product.id && p.titleParts.brand.startsWith(brand) && p.titleParts.brand.includes(tech))
          .slice(0, 4);
        if (related.length === 0) return null;
        return (
          <section className="bg-white">
            <div className="mx-auto max-w-[1200px] px-5 py-16">
            <div className="mb-6 flex items-end justify-between border-b border-[#ddd] pb-3">
              <div>
                <p className="mb-1 text-[#FF6720]" style={{ fontFamily: "Purista, sans-serif", fontWeight: 700, fontStyle: "italic", fontSize: 18, lineHeight: 1 }}>TAMBIÉN TE PUEDE INTERESAR</p>
                <h2 className="m-0 uppercase text-[#222]" style={{ fontFamily: "Purista, sans-serif", fontWeight: 700, fontStyle: "italic", fontSize: 35, lineHeight: 1 }}>Productos Relacionados</h2>
              </div>
              <Link href="/productos" className="border-b-2 border-[#FF6720] pb-[2px] uppercase text-[#FF6720] no-underline" style={{ fontFamily: "Purista, sans-serif", fontWeight: 700, fontStyle: "italic", fontSize: 15, lineHeight: 1, verticalAlign: "middle" }}>Ver productos</Link>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((rp) => {
                const rpBrand = rp.titleParts.brand.split(" ")[0];
                const rpTech = rp.titleParts.brand.includes("AGM") ? "AGM" : rp.titleParts.brand.includes("EFB") ? "EFB" : "SMF";
                return (
                <article key={rp.id} className="flex flex-col border border-[#ddd] bg-white transition-shadow hover:shadow-lg">
                  <div className="w-full bg-[#E0E0E0]">
                    <img src={rp.images[0]} alt={rp.sku} className="block h-auto w-full" />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <p className="mb-1 text-[#FF6720]" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 12, lineHeight: 1 }}>{rpBrand === "GLOBAL" ? "GLOBAL" : "DPM 3"} &bull; {rpTech}</p>
                    <h3 className="m-0 mb-1" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 500, fontSize: 22, lineHeight: 1, color: "#1E1E1E" }}>{rp.sku}</h3>
                    <p className="mb-4" style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 15, lineHeight: 1, color: "#4B4F54" }}>{rp.specs}</p>
                    <div className="mb-4 flex items-baseline gap-2">
                      <span style={{ fontFamily: "Purista, sans-serif", fontWeight: 700, fontStyle: "italic", fontSize: 30, lineHeight: 1, verticalAlign: "super", color: "#1E1E1E" }}>S/. {rp.price}</span>
                      <span style={{ fontFamily: "Purista, sans-serif", fontWeight: 500, fontStyle: "italic", fontSize: 14, lineHeight: 1, verticalAlign: "super", textDecoration: "line-through", color: "#bbb" }}>S/. {rp.oldPrice}</span>
                    </div>
                    <Link
                      href={`/productos/${rp.id}`}
                      className="-skew-x-[15deg] mt-auto block w-full border bg-transparent px-[10px] py-[10px] text-center text-[13px] font-bold uppercase text-[#FF6720] no-underline transition-colors hover:text-white"
                      style={{ borderColor: "#FF6720" }}
                      onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = "#FF9D6E"; }}
                      onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; }}
                    >
                      <span className="inline-block skew-x-[15deg]">VER PRODUCTO</span>
                    </Link>
                  </div>
                </article>
                );
              })}
            </div>
            </div>
          </section>
        );
      })()}

      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute right-6 top-6 z-10 flex h-10 w-10 cursor-pointer items-center justify-center bg-white/20 text-2xl text-white transition-colors hover:bg-white/40"
          >
            ✕
          </button>
          <img
            src={product.images[selectedImage]}
            alt={product.sku}
            className="max-h-[90vh] max-w-[90vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}

      <Footer />
    </>
  );
}
