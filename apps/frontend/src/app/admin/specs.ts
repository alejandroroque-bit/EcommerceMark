import type { SpecsGroup } from "./types";

export function parseSpecs(value: string): SpecsGroup[] {
  try {
    const v = JSON.parse(value || "null");
    if (!Array.isArray(v)) return [];
    return (v as unknown[])
      .map((g) => {
        const grp = g as { group?: unknown; rows?: unknown };
        return {
          group: typeof grp?.group === "string" ? (grp.group as string) : "",
          rows: Array.isArray(grp?.rows)
            ? (grp.rows as { label?: unknown; value?: unknown }[]).map((r) => ({
                label:
                  typeof r?.label === "string" ? (r.label as string) : "",
                value:
                  typeof r?.value === "string" ? (r.value as string) : "",
              }))
            : [],
        };
      })
      .filter((g) => g.group !== "" || g.rows.length > 0);
  } catch {
    return [];
  }
}

export function serializeSpecs(groups: SpecsGroup[]): string {
  const cleaner = groups
    .filter((g) => g.group !== "" || g.rows.length > 0)
    .map((g) => ({
      group: g.group,
      rows: g.rows.filter((r) => r.label !== "" || r.value !== ""),
    }));
  return cleaner.length ? JSON.stringify(cleaner, null, 2) : "";
}