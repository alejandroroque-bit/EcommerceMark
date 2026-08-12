import { useState } from "react";
import type { SpecsGroup, SpecsRow } from "./types";
import { parseSpecs, serializeSpecs } from "./specs";
import { inputCls, dangerBtnCls, darkBtnCls } from "./styles";

export default function SpecsGroupsEditor({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const [groups, setGroups] = useState<SpecsGroup[]>(() => parseSpecs(value));

  const update = (next: SpecsGroup[]) => {
    setGroups(next);
    onChange(serializeSpecs(next));
  };

  const editGroup = (gi: number, patch: Partial<SpecsGroup>) =>
    update(groups.map((g, i) => (i === gi ? { ...g, ...patch } : g)));

  const editRow = (gi: number, ri: number, patch: Partial<SpecsRow>) =>
    editGroup(gi, {
      rows: groups[gi].rows.map((r, j) => (j === ri ? { ...r, ...patch } : r)),
    });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-[12px] text-[#999]">
          Agrupa las especificaciones técnicas. Cada grupo tiene etiquetas con
          su valor.
        </p>
        <button
          type="button"
          onClick={() => update([...groups, { group: "", rows: [{ label: "", value: "" }] }])}
          className={darkBtnCls}
        >
          + Agregar grupo
        </button>
      </div>

      {groups.length === 0 && (
        <p className="rounded border border-dashed border-[#ccc] bg-[#fafafa] px-3 py-4 text-[13px] text-[#999]">
          Sin grupos aún. Presiona &quot;Agregar grupo&quot; para empezar.
        </p>
      )}

      {groups.map((g, gi) => (
        <div key={gi} className="rounded border border-[#ddd] bg-[#fafafa] p-3">
          <div className="mb-2 flex items-center gap-2">
            <input
              className={inputCls}
              value={g.group}
              placeholder="Nombre del grupo (ej: Información técnica)"
              onChange={(e) => editGroup(gi, { group: e.target.value })}
            />
            <button
              type="button"
              onClick={() => update(groups.filter((_, i) => i !== gi))}
              className={`${dangerBtnCls} h-[34px] w-[34px]`}
              title="Quitar grupo"
            >
              &#10005;
            </button>
          </div>

          <div className="space-y-2">
            {g.rows.map((r, ri) => (
              <div key={ri} className="flex items-center gap-2">
                <input
                  className={inputCls}
                  value={r.label}
                  placeholder="Etiqueta (ej: Tecnología)"
                  onChange={(e) => editRow(gi, ri, { label: e.target.value })}
                />
                <input
                  className={inputCls}
                  value={r.value}
                  placeholder="Valor (ej: SMF)"
                  onChange={(e) => editRow(gi, ri, { value: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() =>
                    editGroup(gi, { rows: g.rows.filter((_, j) => j !== ri) })
                  }
                  className={`${dangerBtnCls} h-[34px] w-[34px]`}
                  title="Quitar fila"
                >
                  &#10005;
                </button>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => editGroup(gi, { rows: [...g.rows, { label: "", value: "" }] })}
            className="mt-2 cursor-pointer rounded border border-[#ccc] bg-white px-3 py-1 text-[13px] text-[#666] hover:bg-[#eee]"
          >
            + Agregar fila
          </button>
        </div>
      ))}
    </div>
  );
}