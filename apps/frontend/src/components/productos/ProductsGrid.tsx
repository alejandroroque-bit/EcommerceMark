import { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { useCatalog } from "@/lib/catalog";
import type { Product as CatalogProduct } from "@/data/products";

interface Props {
  brandFilter: string;
  techFilter: string;
  sortOrder: "asc" | "desc" | null;
  onBrandChange: (v: string) => void;
  onTechChange: (v: string) => void;
  batterieIds?: number[] | null;
}

interface Product {
  id: number;
  image: string;
  sku: string;
  specs: string;
  price: number;
  oldPrice: number;
  tech: "SMF" | "EFB" | "AGM";
  brand: "DPM3" | "GLOBAL";
}

const PER_PAGE = 3;

interface SectionLists {
  smfProducts: Product[];
  efbProducts: Product[];
  globalSmfProducts: Product[];
  globalEfbProducts: Product[];
  globalAgmProducts: Product[];
}

function buildSections(allProducts: CatalogProduct[]): SectionLists {
  const byBrand = (brand: string, tech: string) =>
    allProducts
      .filter((p) => {
        const b = p.titleParts.brand.toUpperCase();
        return (
          Boolean(p.images[0]) && b.startsWith(brand) && b.includes(tech)
        );
      })
      .map((p) => ({
        id: p.id,
        image: p.images[0],
        sku: p.sku,
        specs: p.specs,
        price: p.price,
        oldPrice: p.oldPrice,
        tech: tech as Product["tech"],
        brand: brand as Product["brand"],
      }));

  return {
    smfProducts: byBrand("DPM3", "SMF"),
    efbProducts: byBrand("DPM3", "EFB"),
    globalSmfProducts: byBrand("GLOBAL", "SMF"),
    globalEfbProducts: byBrand("GLOBAL", "EFB"),
    globalAgmProducts: byBrand("GLOBAL", "AGM"),
  };
}

function SectionHeader({ badge, title, desc, accent }: { badge: string; title: string; desc: string; accent?: string }) {
  const color = accent || "#FF6720";
  return (
    <div className="mb-5 flex items-center gap-5 bg-[#1A1A1A] px-5 py-[15px] text-white"
      style={{ borderLeft: `8px solid ${color}` }}
    >
      <div
        className="flex items-center justify-center"
        style={{ transform: "skewX(-20deg)", width: 90, height: 40, backgroundColor: color }}
      >
        <span
          className="inline-block uppercase leading-none text-white"
          style={{
            transform: "skewX(20deg)",
            fontFamily: "Purista, sans-serif",
            fontWeight: 700,
            fontStyle: "italic",
            fontSize: 32,
          }}
        >
          {badge}
        </span>
      </div>
      <div>
        <h3
          className="italic"
          style={{
            fontFamily: "Purista, sans-serif",
            fontWeight: 700,
            fontStyle: "italic",
            fontSize: 15,
          }}
        >
          {title}
        </h3>
        <p
          className="text-[#ccc]"
          style={{
            fontFamily: "Kanit, sans-serif",
            fontWeight: 300,
            fontStyle: "normal",
            fontSize: 15,
          }}
        >
          {desc}
        </p>
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: Product }) {
  const accentColor = product.brand === "GLOBAL" ? "#437CB3" : "#FF6720";
  return (
    <article className="group flex flex-col border border-[#E0E0E0] transition-shadow hover:shadow-lg">
      <div className="flex h-[250px] w-full items-center justify-center overflow-hidden bg-[#CCCCCC] text-[#888]">
        <img src={product.image} alt={product.sku} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110" />
      </div>
      <div className="flex flex-col p-5">
        <div className="mb-[5px] text-[12px] font-bold" style={{ color: accentColor }}>
          {product.brand === "GLOBAL" ? "GLOBAL" : "DPM 3"} &bull; {product.tech}
        </div>
        <h4
          className="mb-[10px] text-[20px] font-bold italic text-[#1A1A1A]"
          style={{ fontFamily: "Purista, sans-serif", fontWeight: 700, fontStyle: "italic" }}
        >
          {product.sku}
        </h4>
        <p className="mb-[15px] text-[14px] text-[#666]">{product.specs}</p>
        <div className="mb-5 flex items-baseline gap-[10px]">
          <span
            className="text-[24px] font-bold italic text-[#1A1A1A]"
            style={{ fontFamily: "Purista, sans-serif", fontWeight: 700, fontStyle: "italic" }}
          >
            S/. {product.price}
          </span>
          <span className="text-[16px] text-[#aaa] line-through">S/. {product.oldPrice}</span>
        </div>
        <Link
          href={`/productos/${product.id}`}
          className="-skew-x-[15deg] block w-full border bg-transparent px-[10px] py-[10px] text-center font-bold uppercase transition-colors hover:text-white"
          style={{
            borderColor: "#FF6720",
            color: "#FF6720",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = "#FF9D6E";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          <span className="inline-block skew-x-[15deg]">VER PRODUCTO</span>
        </Link>
      </div>
    </article>
  );
}

function showSection(techFilter: string, sectionTech: "SMF" | "EFB" | "AGM") {
  return techFilter === "Todas" || techFilter === sectionTech;
}

function calcTotalPages(sections: Product[][]) {
  return Math.max(...sections.map(s => Math.ceil(s.length / PER_PAGE)), 1);
}

export default function ProductsGrid({ brandFilter, techFilter, sortOrder, onBrandChange, onTechChange, batterieIds }: Props) {
  const [page, setPage] = useState(0);
  const { products: catalogProducts } = useCatalog();
  const { smfProducts, efbProducts, globalSmfProducts, globalEfbProducts, globalAgmProducts } =
    useMemo(() => buildSections(catalogProducts), [catalogProducts]);
  useEffect(() => { setPage(0); }, [brandFilter, techFilter, sortOrder]);
  const brandDmp3 = brandFilter === "Todas las marcas" || brandFilter === "DPM3";
  const brandGlobal = brandFilter === "Todas las marcas" || brandFilter === "GLOBAL";

  const matchesBattery = (p: Product) => batterieIds === null || batterieIds === undefined || batterieIds.includes(p.id);

  const sortProducts = (list: Product[]): Product[] => {
    if (!sortOrder) return list;
    return [...list].sort((a, b) => sortOrder === "asc" ? a.price - b.price : b.price - a.price);
  };

  const visibleSections: { products: Product[]; tech: "SMF" | "EFB" | "AGM"; brand: string; badge: string; title: string; desc: string; accent?: string }[] = [];
  if (showSection(techFilter, "SMF") && brandDmp3) {
    visibleSections.push({ products: sortProducts(smfProducts.filter(matchesBattery)), tech: "SMF", brand: "DPM3", badge: "SMF", title: "DPM3", desc: "Sealed Maintenance Free (Sellado y Libre de Mantenimiento)" });
  }
  if (showSection(techFilter, "EFB") && brandDmp3) {
    visibleSections.push({ products: sortProducts(efbProducts.filter(matchesBattery)), tech: "EFB", brand: "DPM3", badge: "EFB", title: "DPM3", desc: "Enhanced Flooded Battery (Batería Inundada Mejorada)" });
  }
  if (showSection(techFilter, "SMF") && brandGlobal) {
    visibleSections.push({ products: sortProducts(globalSmfProducts.filter(matchesBattery)), tech: "SMF", brand: "GLOBAL", badge: "SMF", title: "GLOBAL", desc: "Sealed Maintenance Free (Sellado y Libre de Mantenimiento)", accent: "#437CB3" });
  }
  if (showSection(techFilter, "EFB") && brandGlobal) {
    visibleSections.push({ products: sortProducts(globalEfbProducts.filter(matchesBattery)), tech: "EFB", brand: "GLOBAL", badge: "EFB", title: "GLOBAL", desc: "Enhanced Flooded Battery (Batería Inundada Mejorada)", accent: "#437CB3" });
  }
  if (showSection(techFilter, "AGM") && brandGlobal) {
    visibleSections.push({ products: sortProducts(globalAgmProducts.filter(matchesBattery)), tech: "AGM", brand: "GLOBAL", badge: "AGM", title: "GLOBAL", desc: "Absorbent Glass Mat (Batería de Fibra de Vidrio Absorbente)", accent: "#437CB3" });
  }

  const total = visibleSections.reduce((sum, s) => sum + s.products.length, 0);
  const totalPages = visibleSections.length > 0
    ? Math.max(...visibleSections.map(s => Math.ceil(s.products.length / PER_PAGE)), 1)
    : 1;
  const maxPage = Math.min(totalPages - 1, 3);
  const safePage = Math.min(page, maxPage);

  const pillLabel = brandFilter !== "Todas las marcas" ? brandFilter : techFilter !== "Todas" ? techFilter : "Todos";

  const isFiltering = brandFilter !== "Todas las marcas" || techFilter !== "Todas";
  const getPage = (products: Product[]) => isFiltering
    ? products
    : products.slice(safePage * PER_PAGE, safePage * PER_PAGE + PER_PAGE);

  function Pagination() {
    if (isFiltering || totalPages <= 1) return null;
    const pages = Array.from({ length: Math.min(totalPages, 4) }, (_, i) => i);
    return (
      <div className="flex items-center justify-center gap-[10px] py-10">
        <button
          onClick={() => setPage(Math.max(0, safePage - 1))}
          disabled={safePage === 0}
          className="flex h-[45px] w-[45px] items-center justify-center rounded-[8px] border border-[#dcdcdc] bg-white text-[#CDCDCD] no-underline transition-colors hover:border-[#FF6720] hover:text-[#FF6720] disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ fontFamily: "Purista, sans-serif", fontWeight: 700, fontStyle: "italic", fontSize: 14, lineHeight: 1 }}
        >&lt;</button>
        {pages.map((i) => (
          <button
            key={i}
            onClick={() => setPage(i)}
            className="flex h-[45px] w-[45px] cursor-pointer items-center justify-center rounded-[8px] border no-underline transition-colors"
            style={{
              fontFamily: "Purista, sans-serif",
              fontWeight: 700,
              fontStyle: "italic",
              fontSize: 14,
              lineHeight: 1,
              borderColor: safePage === i ? "#FF6720" : "#dcdcdc",
              backgroundColor: safePage === i ? "#FF6720" : "white",
              color: safePage === i ? "white" : "#CDCDCD",
            }}
          >
            {i + 1}
          </button>
        ))}
        <button
          onClick={() => setPage(Math.min(maxPage, safePage + 1))}
          disabled={safePage >= maxPage}
          className="flex h-[45px] w-[45px] items-center justify-center rounded-[8px] border border-[#dcdcdc] bg-white text-[#CDCDCD] no-underline transition-colors hover:border-[#FF6720] hover:text-[#FF6720] disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ fontFamily: "Purista, sans-serif", fontWeight: 700, fontStyle: "italic", fontSize: 14, lineHeight: 1 }}
        >&gt;</button>
      </div>
    );
  }

  return (
    <div className="flex-1">
      <div className="mb-5 flex items-center justify-between border-b border-[#e0e0e0] pb-3">
        <div style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 15, lineHeight: 1, color: "#777" }}>
          Mostrando <strong style={{ fontFamily: "Kanit, sans-serif", fontWeight: 700, fontSize: 15, lineHeight: 1, color: "#333" }}>{total}</strong> productos
        </div>
        <button
          onClick={() => { onBrandChange("Todas las marcas"); onTechChange("Todas"); setPage(0); }}
          className="flex cursor-pointer items-center gap-2 border border-[#e0e0e0] bg-white px-4 py-[6px] transition-colors hover:bg-[#f9f9f9]"
          style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400, fontSize: 18, lineHeight: 1, color: "#CDCDCD" }}
        >
          <span>{pillLabel}</span>
          <span className="text-[12px] font-bold">&#10005;</span>
        </button>
      </div>

      {visibleSections.map((section) => {
        const pageItems = getPage(section.products);
        if (pageItems.length === 0) return null;
        return (
          <div key={`${section.brand}-${section.tech}`}>
            <SectionHeader
              badge={section.badge}
              title={section.title}
              desc={section.desc}
              accent={section.accent}
            />
            <div className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {pageItems.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        );
      })}

      {visibleSections.length === 0 && (
        <p className="py-20 text-center text-[#888]">No hay productos que coincidan con los filtros.</p>
      )}

      <Pagination />
    </div>
  );
}
