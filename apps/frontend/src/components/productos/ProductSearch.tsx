"use client";

import { useState } from "react";
import {
  useCatalog,
  brandsOf,
  modelsOf,
  yearsOf,
  findBatteryIn,
} from "@/lib/catalog";

interface Props {
  onBrandChange: (brand: string) => void;
  onBatterieChange?: (ids: number[] | null) => void;
}

const selectClass =
  "flex-1 min-w-0 h-[45px] rounded-[5px] border border-[#999] bg-[#DDDDDD] px-[15px] text-[#1E1E1E] outline-none transition-colors focus:border-brand";

const selectStyle = {
  fontFamily: "Kanit, sans-serif",
  fontWeight: 400,
  fontSize: 18,
  lineHeight: 1,
} as const;

export default function ProductSearch({ onBrandChange, onBatterieChange }: Props) {
  const { batteryGuide: guide, products: catalogProducts } = useCatalog();
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");

  const models = brand ? modelsOf(guide, brand) : [];
  const years = brand && model ? yearsOf(guide, brand, model) : [];

  const handleBrand = (value: string) => {
    setBrand(value);
    setModel("");
    setYear("");
  };

  const handleModel = (value: string) => {
    setModel(value);
    setYear("");
  };

  const handleSearch = () => {
    if (!brand || !model || !year) return;
    const results = findBatteryIn(guide, catalogProducts, brand, model, year);
    onBatterieChange?.(results.map((p) => p.id));
    if (results.length > 0) {
      onBrandChange("Todas las marcas");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <section className="flex flex-col items-center bg-[#f4f4f4] px-5 py-10">
      <h2
        className="mb-[25px] text-center text-[25px] uppercase tracking-[1px] text-brand"
        style={{
          fontFamily: "Purista, sans-serif",
          fontWeight: 800,
          fontStyle: "italic",
        }}
      >
        ENCUENTRA TU BATERÍA
      </h2>

      <div className="mb-[25px] flex w-full max-w-[900px] gap-[15px] max-md:flex-col">
        <select
          value={brand}
          style={selectStyle}
          className={selectClass}
          onChange={(e) => handleBrand(e.target.value)}
        >
          <option value="" disabled>
            Marca de vehículo
          </option>
          {brandsOf(guide).map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
        <select
          value={model}
          style={selectStyle}
          className={selectClass}
          onChange={(e) => handleModel(e.target.value)}
          disabled={!brand}
        >
          <option value="" disabled>
            Modelo
          </option>
          {models.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
        <select
          value={year}
          style={selectStyle}
          className={selectClass}
          onChange={(e) => setYear(e.target.value)}
          disabled={!model}
          onKeyDown={handleKeyDown}
        >
          <option value="" disabled>
            Año
          </option>
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>

      <div className="flex gap-5 max-md:flex-col max-md:w-full">
        <button
          onClick={handleSearch}
          className="-skew-x-[15deg] cursor-pointer border-none bg-brand px-[30px] py-3 text-white"
        >
          <span className="inline-block skew-x-[15deg] text-sm font-bold italic uppercase md:text-base"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            BUSCAR MI BATERÍA
          </span>
        </button>
        <a
          href="https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20%C2%BFno%20sabes%20cu%C3%A1l%20elegir%3F%20Necesito%20asesoramiento%20para%20elegir%20la%20bater%C3%ADa%20ideal%20para%20mi%20veh%C3%ADculo."
          target="_blank"
          rel="noopener noreferrer"
          className="-skew-x-[15deg] inline-block border border-[#2AA81A] bg-transparent px-[30px] py-3 text-[#2AA81A] no-underline transition-colors hover:bg-[#2AA81A] hover:text-white"
        >
          <span className="inline-block skew-x-[15deg] text-sm font-bold italic uppercase md:text-base"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
            }}
          >
            HABLAR CON UN EXPERTO
          </span>
        </a>
      </div>
    </section>
  );
}