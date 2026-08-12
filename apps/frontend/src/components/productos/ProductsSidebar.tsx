export type SortOrder = "asc" | "desc" | null;

interface Props {
  brandFilter: string;
  techFilter: string;
  sortOrder: SortOrder;
  onBrandChange: (brand: string) => void;
  onTechChange: (tech: string) => void;
  onSortChange: (order: SortOrder) => void;
}

export default function ProductsSidebar({ brandFilter, techFilter, sortOrder, onBrandChange, onTechChange, onSortChange }: Props) {
  return (
    <aside className="flex w-full flex-col gap-5 md:w-[300px] md:min-w-[300px]">
      <div className="border border-[#E0E0E0]">
        <div
          className="flex items-center justify-between bg-[#1A1A1A] px-[15px] py-[15px] text-white uppercase"
          style={{
            fontFamily: "Purista, sans-serif",
            fontWeight: 700,
            fontStyle: "italic",
          }}
        >
          MARCA DE VEHÍCULO <span className="text-sm">▼</span>
        </div>
        <div className="bg-white py-[10px]">
          {[
            { label: "Todas las marcas" },
            { label: "DPM3" },
            { label: "GLOBAL" },
          ].map((item) => (
            <label
              key={item.label}
              className="flex cursor-pointer items-center px-[15px] py-[10px] text-[15px] text-[#333]"
              style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}
            >
              <input
                type="checkbox"
                checked={brandFilter === item.label}
                onChange={() => onBrandChange(item.label)}
                className="mr-3 h-[18px] w-[18px] appearance-none border border-[#888] bg-white checked:border-brand checked:bg-brand"
                style={{
                  backgroundSize: "contain",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  backgroundImage: `url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e")`,
                }}
              />
              {item.label}
            </label>
          ))}
        </div>
      </div>

      <div className="border border-[#E0E0E0]">
        <div
          className="flex items-center justify-between bg-[#1A1A1A] px-[15px] py-[15px] text-white uppercase"
          style={{
            fontFamily: "Purista, sans-serif",
            fontWeight: 700,
            fontStyle: "italic",
          }}
        >
          TECNOLOGÍA <span className="text-sm">▼</span>
        </div>
        <div className="bg-white py-[10px]">
          {[
            { label: "Todas" },
            { label: "SMF" },
            { label: "EFB" },
            { label: "AGM" },
          ].map((item) => (
            <label
              key={item.label}
              className="flex cursor-pointer items-center px-[15px] py-[10px] text-[15px] text-[#333]"
              style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}
            >
              <input
                type="checkbox"
                checked={techFilter === item.label}
                onChange={() => onTechChange(item.label)}
                className="mr-3 h-[18px] w-[18px] appearance-none border border-[#888] bg-white checked:border-brand checked:bg-brand"
                style={{
                  backgroundSize: "contain",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  backgroundImage: `url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e")`,
                }}
              />
              {item.label}
            </label>
          ))}
        </div>
      </div>

      <div className="border-l-[5px] border-brand bg-[#1A1A1A] p-5 text-white">
        <div className="mb-[5px] text-[14px] font-bold text-brand">
          ¿No sabes cuál elegir?
        </div>
        <h3
          className="mb-[10px] text-[18px] font-bold italic"
          style={{
            fontFamily: "Purista, sans-serif",
            fontWeight: 700,
            fontStyle: "italic",
          }}
        >
          TE ASESORAMOS GRATIS
        </h3>
        <p className="mb-5 text-[13px] text-[#ccc]">
          Cuéntanos tu vehículo y te recomendamos la batería ideal.
        </p>
        <a
          href="https://wa.me/51998176750?text=Hola%20DPM3%20BATTERY%20SHOP%2C%20%C2%BFno%20sabes%20cu%C3%A1l%20elegir%3F%20Necesito%20asesoramiento%20para%20elegir%20la%20bater%C3%ADa%20ideal%20para%20mi%20veh%C3%ADculo."
          target="_blank"
          rel="noopener noreferrer"
          className="-skew-x-[15deg] block w-full cursor-pointer border-2 border-transparent bg-[#2AA81A] px-5 py-3 text-center font-bold italic text-white no-underline transition-colors hover:border-[#2AA81A] hover:bg-[#1F7A1A]"
          style={{ fontFamily: "Purista, sans-serif", fontSize: 15 }}
        >
          <span className="inline-block skew-x-[15deg] whitespace-nowrap">
            HABLAR CON UN EXPERTO
          </span>
        </a>
      </div>

      <div className="border border-[#E0E0E0]">
        <div
          className="flex items-center justify-between bg-[#1A1A1A] px-[15px] py-[15px] text-white uppercase"
          style={{
            fontFamily: "Purista, sans-serif",
            fontWeight: 700,
            fontStyle: "italic",
          }}
        >
          OTROS <span className="text-sm">▼</span>
        </div>
        <div className="bg-white py-[10px]">
          {[
            { label: "Más vendidos", sort: null as SortOrder },
            { label: "Destacados", sort: null as SortOrder },
            { label: "Menos a mayor precio", sort: "asc" as SortOrder },
            { label: "Mayor a menor precio", sort: "desc" as SortOrder },
          ].map((item) => (
            <label
              key={item.label}
              className="flex cursor-pointer items-center px-[15px] py-[10px] text-[15px] text-[#333]"
              style={{ fontFamily: "Kanit, sans-serif", fontWeight: 400 }}
            >
              <input
                type="checkbox"
                checked={item.sort !== null && sortOrder === item.sort}
                onChange={() => {
                  if (item.sort === null) return;
                  onSortChange(sortOrder === item.sort ? null : item.sort);
                }}
                className="mr-3 h-[18px] w-[18px] appearance-none border border-[#888] bg-white checked:border-brand checked:bg-brand"
                style={{
                  backgroundSize: "contain",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                  backgroundImage: `url("data:image/svg+xml,%3csvg viewBox='0 0 16 16' fill='white' xmlns='http://www.w3.org/2000/svg'%3e%3cpath d='M12.207 4.793a1 1 0 010 1.414l-5 5a1 1 0 01-1.414 0l-2-2a1 1 0 011.414-1.414L6.5 9.086l4.293-4.293a1 1 0 011.414 0z'/%3e%3c/svg%3e")`,
                }}
              />
              {item.label}
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}
