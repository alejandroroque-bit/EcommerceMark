import { useMemo, useState } from "react";
import type { Row } from "./types";
import { inputCls } from "./styles";

const PER_PAGE = 10;

const TECH_FILTERS = ["Todas", "SMF", "EFB", "AGM"];
const BRAND_FILTERS = ["Todas las marcas", "DPM3", "GLOBAL"];

export default function ProductTable({
  products,
  onNew,
  onEdit,
  onDelete,
}: {
  products: Row[];
  onNew: () => void;
  onEdit: (p: Row) => void;
  onDelete: (p: Row) => void;
}) {
  const [tech, setTech] = useState("Todas");
  const [brand, setBrand] = useState("Todas las marcas");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(0);

  const filtered = useMemo(
    () =>
      products.filter((p) => {
        const parts = p.category.split("-");
        const pBrand = (parts[0] ?? "").toUpperCase();
        const pTech = (parts[parts.length - 1] ?? "").toUpperCase();
        const techOk = tech === "Todas" || pTech === tech;
        const brandOk = brand === "Todas las marcas" || pBrand === brand;
        const q = query.trim().toLowerCase();
        const queryOk =
          !q ||
          p.sku.toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q);
        return techOk && brandOk && queryOk;
      }),
    [products, tech, brand, query]
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages - 1);
  const pageItems = filtered.slice(
    safePage * PER_PAGE,
    safePage * PER_PAGE + PER_PAGE
  );

  const resetPage = (fn: (v: string) => void) => (v: string) => {
    fn(v);
    setPage(0);
  };

  const selectCls = `${inputCls} w-auto min-w-[130px]`;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[15px] text-[#555]">
          {products.length} productos en el catálogo
        </p>
        <button
          onClick={onNew}
          className="-skew-x-[12deg] cursor-pointer border-none bg-brand px-5 py-2 uppercase text-white"
        >
          <span className="inline-block skew-x-[12deg] font-bold italic text-[13px]">
            Nuevo producto
          </span>
        </button>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-3">
        <div>
          <label className="mb-1 block text-[12px] font-bold uppercase tracking-wide text-[#888]">
            Tecnología
          </label>
          <select
            value={tech}
            onChange={(e) => resetPage(setTech)(e.target.value)}
            className={selectCls}
          >
            {TECH_FILTERS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-[12px] font-bold uppercase tracking-wide text-[#888]">
            Marca
          </label>
          <select
            value={brand}
            onChange={(e) => resetPage(setBrand)(e.target.value)}
            className={selectCls}
          >
            {BRAND_FILTERS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </div>
        <div className="min-w-[200px] flex-1">
          <label className="mb-1 block text-[12px] font-bold uppercase tracking-wide text-[#888]">
            Buscar
          </label>
          <input
            value={query}
            onChange={(e) => resetPage(setQuery)(e.target.value)}
            placeholder="SKU o título…"
            className={inputCls}
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-[10px] border border-[#ddd] bg-white">
        <table className="w-full border-collapse text-left text-[14px]">
          <thead>
            <tr className="border-b border-[#ddd] text-[12px] uppercase text-[#888]">
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">SKU</th>
              <th className="px-4 py-3">Categoría</th>
              <th className="px-4 py-3">Precio</th>
              <th className="px-4 py-3">Imágs</th>
              <th className="px-4 py-3 text-right">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.map((p) => (
              <tr
                key={p.id}
                className="border-b border-[#eee] last:border-none hover:bg-[#fafafa]"
              >
                <td className="px-4 py-3 text-[#999]">{p.id}</td>
                <td className="px-4 py-3 font-semibold text-[#1e1e1e]">{p.sku}</td>
                <td className="px-4 py-3 text-[#555]">{p.category}</td>
                <td className="px-4 py-3 text-[#1e1e1e]">S/. {p.price}</td>
                <td className="px-4 py-3 text-[#888]">{p.images?.length ?? 0}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => onEdit(p)}
                    className="mr-2 cursor-pointer rounded bg-[#1e1e1e] px-3 py-1.5 text-[13px] text-white hover:opacity-85"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => onDelete(p)}
                    className="cursor-pointer rounded border border-red-300 px-3 py-1.5 text-[13px] text-red-600 hover:bg-red-50"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <p className="px-4 py-10 text-center text-[#888]">
            No hay productos que coincidan con los filtros.
          </p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-[13px] text-[#888]">
          Mostrando{" "}
          <strong className="text-[#1e1e1e]">
            {filtered.length === 0 ? 0 : safePage * PER_PAGE + 1}–
            {Math.min((safePage + 1) * PER_PAGE, filtered.length)}
          </strong>{" "}
          de <strong className="text-[#1e1e1e]">{filtered.length}</strong>{" "}
          {filtered.length === products.length ? "productos" : "resultados"}
        </p>

        {totalPages > 1 && (
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage(Math.max(0, safePage - 1))}
              disabled={safePage === 0}
              className="flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded border border-[#dcdcdc] bg-white text-[#555] hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40"
            >
              &lt;
            </button>
            {Array.from({ length: totalPages }, (_, i) => i).map((i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className="flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded border text-[13px] font-semibold"
                style={{
                  borderColor: safePage === i ? "#FF6720" : "#dcdcdc",
                  backgroundColor: safePage === i ? "#FF6720" : "#fff",
                  color: safePage === i ? "#fff" : "#555",
                }}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage(Math.min(totalPages - 1, safePage + 1))}
              disabled={safePage >= totalPages - 1}
              className="flex h-[32px] w-[32px] cursor-pointer items-center justify-center rounded border border-[#dcdcdc] bg-white text-[#555] hover:border-brand hover:text-brand disabled:cursor-not-allowed disabled:opacity-40"
            >
              &gt;
            </button>
          </div>
        )}
      </div>
    </>
  );
}