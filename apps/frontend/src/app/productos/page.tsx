"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductsBanner from "@/components/productos/ProductsBanner";
import ProductSearch from "@/components/productos/ProductSearch";
import ProductsSidebar, { type SortOrder } from "@/components/productos/ProductsSidebar";
import ProductsGrid from "@/components/productos/ProductsGrid";
import Footer from "@/components/Footer";

function ProductosContent() {
  const searchParams = useSearchParams();
  const brandParam = searchParams.get("brand");
  const techParam = searchParams.get("tech");

  const initialBrand = brandParam === "DPM3" || brandParam === "GLOBAL"
    ? brandParam
    : "Todas las marcas";
  const initialTech = techParam === "SMF" || techParam === "EFB" || techParam === "AGM"
    ? techParam
    : "Todas";

  const [brandFilter, setBrandFilter] = useState(initialBrand);
  const [techFilter, setTechFilter] = useState(initialTech);
  const [sortOrder, setSortOrder] = useState<SortOrder>(null);
  const [batterieIds, setBatterieIds] = useState<number[] | null>(null);

  const handleSidebarBrand = (value: string) => {
    setBatterieIds(null);
    setBrandFilter(value);
  };
  const handleSidebarTech = (value: string) => {
    setBatterieIds(null);
    setTechFilter(value);
  };

  return (
    <>
      <ProductsBanner />
      <ProductSearch onBrandChange={setBrandFilter} onBatterieChange={setBatterieIds} />
      <section className="bg-white">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-5 px-5 py-10 md:flex-row">
          <ProductsSidebar
            brandFilter={brandFilter}
            techFilter={techFilter}
            sortOrder={sortOrder}
            onBrandChange={handleSidebarBrand}
            onTechChange={handleSidebarTech}
            onSortChange={setSortOrder}
          />
          <ProductsGrid brandFilter={brandFilter} techFilter={techFilter} sortOrder={sortOrder} onBrandChange={handleSidebarBrand} onTechChange={handleSidebarTech} batterieIds={batterieIds} />
        </div>
      </section>
      <Footer />
    </>
  );
}

export default function ProductosPage() {
  return (
    <Suspense>
      <ProductosContent />
    </Suspense>
  );
}
