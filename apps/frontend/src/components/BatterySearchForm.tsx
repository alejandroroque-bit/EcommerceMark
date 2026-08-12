"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import {
  useCatalog,
  brandsOf,
  modelsOf,
  yearsOf,
  findBatteryIn,
} from "@/lib/catalog";
import type { Product } from "@/data/products";

interface Props {
  variant?: "dark" | "light";
  actionSlot?: ReactNode;
}

const darkSelectClass =
  "min-w-[200px] flex-1 appearance-none rounded-[5px] border border-[#444] bg-[#252525] px-5 py-[15px] font-kanit text-base text-white outline-none transition-colors focus:border-brand";

const lightSelectClass =
  "w-full rounded-[4px] border border-[#E0E0E0] px-3 py-3 text-[#333] box-border";

const selectStyle = {
  backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23cccccc' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 15px center",
  backgroundSize: "15px",
} as const;

const labelClass = "mb-2 block text-[15px] font-semibold italic uppercase text-[#333]";
const labelStyle = {
  fontFamily: "Purista, sans-serif",
  fontWeight: 600,
  fontStyle: "italic",
  lineHeight: "100%",
  letterSpacing: "0%",
} as const;

export default function BatterySearchForm({ variant = "dark", actionSlot }: Props) {
  const isLight = variant === "light";
  const { batteryGuide: guide, products: catalogProducts } = useCatalog();
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [results, setResults] = useState<Product[] | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const models = brand ? modelsOf(guide, brand) : [];
  const years = brand && model ? yearsOf(guide, brand, model) : [];

  const selectClass = isLight ? lightSelectClass : darkSelectClass;

  const handleBrand = (value: string) => {
    setBrand(value);
    setModel("");
    setYear("");
  };

  const handleModel = (value: string) => {
    setModel(value);
    setYear("");
  };

  const handleYear = (value: string) => {
    setYear(value);
  };

  const handleSearch = () => {
    if (!brand || !model || !year) return;
    setResults(findBatteryIn(guide, catalogProducts, brand, model, year));
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const renderOptions = (value: string, options: string[]) => (
    <>
      <option value="" disabled>
        {value}
      </option>
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </>
  );

  const brandSelect = (
    <select
      className={selectClass}
      style={selectStyle}
      value={brand}
      onChange={(e) => handleBrand(e.target.value)}
    >
      {renderOptions("Marca de vehículo", brandsOf(guide))}
    </select>
  );

  const modelSelect = (
    <select
      className={selectClass}
      style={selectStyle}
      value={model}
      onChange={(e) => handleModel(e.target.value)}
      disabled={!brand}
    >
      {renderOptions("Modelo", models)}
    </select>
  );

  const yearSelect = (
    <select
      className={selectClass}
      style={selectStyle}
      value={year}
      onChange={(e) => handleYear(e.target.value)}
      disabled={!model}
    >
      {renderOptions("Año", years)}
    </select>
  );

  const searchButton = isLight ? (
    <button
      onClick={handleSearch}
      className="-skew-x-[10deg] mt-[10px] mx-auto block w-fit cursor-pointer border-none bg-brand px-10 py-[10px] uppercase text-white"
      style={{
        fontFamily: "Purista, sans-serif",
        fontWeight: 700,
        fontStyle: "italic",
        fontSize: 15,
      }}
    >
      <span className="inline-block skew-x-[10deg]">BUSCAR MI BATERÍA</span>
    </button>
  ) : (
    <button
      onClick={handleSearch}
      className="-skew-x-[20deg] cursor-pointer border-none bg-brand px-[30px] py-3 text-white transition-colors hover:bg-[#FF9D6E]"
    >
      <span
        className="inline-block skew-x-[20deg] text-sm uppercase md:text-base"
        style={{
          fontFamily: "Purista, sans-serif",
          fontWeight: 700,
          fontStyle: "italic",
        }}
      >
        BUSCAR MI BATERÍA
      </span>
    </button>
  );

  return (
    <div className="flex w-full flex-col items-center gap-[25px]">
      {isLight ? (
        <div className="w-full">
          <div className="mb-5">
            <label className={labelClass} style={labelStyle}>
              Marca de vehículo
            </label>
            {brandSelect}
          </div>
          <div className="mb-5 flex gap-5 max-md:flex-col">
            <div className="flex-1">
              <label className={labelClass} style={labelStyle}>
                Modelo
              </label>
              {modelSelect}
            </div>
            <div className="flex-1">
              <label className={labelClass} style={labelStyle}>
                Año
              </label>
              {yearSelect}
            </div>
          </div>
          {searchButton}
        </div>
      ) : (
        <>
          <div className="flex w-full flex-wrap justify-center gap-5">
            {brandSelect}
            {modelSelect}
            {yearSelect}
          </div>
          <div className="flex flex-wrap justify-center gap-[15px]">
            {searchButton}
            {actionSlot}
          </div>
        </>
      )}

      {modalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-5"
          onClick={closeModal}
        >
          <div
            className="relative max-h-[85vh] w-full max-w-[900px] overflow-y-auto rounded-[15px] bg-white p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeModal}
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E0E0E0] bg-white text-[#666] transition-colors hover:border-[#FF6720] hover:text-[#FF6720]"
              aria-label="Cerrar"
            >
              &#10005;
            </button>

            {results && results.length > 0 ? (
              <>
                <h3
                  className="mb-2 pr-10 text-[22px] font-bold italic uppercase text-[#1A1A1A]"
                  style={{ fontFamily: "Purista, sans-serif", fontWeight: 700, fontStyle: "italic" }}
                >
                  Tu batería {brand} {model} ({year})
                </h3>
                <p className="mb-6 font-kanit text-[15px] text-[#666]">
                  Encontramos {results.length} batería{results.length > 1 ? "s" : ""}{" "}
                  compatible{results.length > 1 ? "s" : ""} con tu vehículo:
                </p>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {results.map((product) => (
                    <article
                      key={product.id}
                      className="group flex flex-col border border-[#E0E0E0] transition-shadow hover:shadow-lg"
                    >
                      <div className="flex h-[180px] w-full items-center justify-center overflow-hidden bg-[#CCCCCC]">
                        <img
                          src={product.images[0]}
                          alt={product.sku}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <div className="flex flex-col p-5">
                        <h4
                          className="mb-[5px] text-[18px] font-bold italic text-[#1A1A1A]"
                          style={{
                            fontFamily: "Purista, sans-serif",
                            fontWeight: 700,
                            fontStyle: "italic",
                          }}
                        >
                          {product.sku}
                        </h4>
                        <p className="mb-2 text-[14px] text-[#666]">{product.specs}</p>
                        <span
                          className="mb-4 text-[22px] font-bold italic text-[#1A1A1A]"
                          style={{
                            fontFamily: "Purista, sans-serif",
                            fontWeight: 700,
                            fontStyle: "italic",
                          }}
                        >
                          S/. {product.price}
                        </span>
                        <Link
                          href={`/productos/${product.id}`}
                          className="-skew-x-[15deg] block w-full border bg-transparent px-[10px] py-[10px] text-center font-bold uppercase text-[#FF6720] transition-colors hover:bg-[#FF9D6E] hover:text-white"
                          style={{ borderColor: "#FF6720" }}
                        >
                          <span className="inline-block skew-x-[15deg]">VER PRODUCTO</span>
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </>
            ) : (
              <div className="py-10 text-center">
                <p className="mb-3 font-kanit text-[16px] font-medium text-[#333]">
                  No encontramos una batería para ese vehículo.
                </p>
                <p className="mb-6 font-kanit text-[14px] text-[#666]">
                  Contáctanos y te asesoramos para encontrar la batería correcta.
                </p>
                <a
                  href="https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20una%20cordial%20bienvenida.%20Estoy%20interesado%20en%20los%20productos%20que%20tienen."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-brand px-8 py-3 uppercase text-white no-underline"
                  style={{
                    fontFamily: "Purista, sans-serif",
                    fontWeight: 700,
                    fontStyle: "italic",
                  }}
                >
                  Asesórate por WhatsApp
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
