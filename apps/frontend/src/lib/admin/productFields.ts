export type ProductPayload = Record<string, unknown>;

function num(v: unknown): number | null {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function str(v: unknown): string | null {
  if (v === null || v === undefined) return null;
  return String(v);
}

export function cleanProduct(body: Record<string, unknown>): ProductPayload {
  return {
    category: str(body.category) ?? "dpm3-smf",
    images: Array.isArray(body.images) ? body.images.map(String) : [],
    specs_image: str(body.specs_image),
    sku: str(body.sku) ?? "",
    specs: str(body.specs),
    price: num(body.price),
    old_price: num(body.old_price),
    title: str(body.title) ?? "",
    brand: str(body.brand),
    model: str(body.model),
    description: str(body.description),
    badges: Array.isArray(body.badges) ? body.badges.map(String) : [],
    breadcrumbs: str(body.breadcrumbs),
    specs_groups: body.specs_groups ?? null,
    pdf_url: str(body.pdf_url),
  };
}

export function isValidProduct(p: ProductPayload): string | null {
  if (!p.sku || !String(p.sku).trim()) return "El SKU es obligatorio";
  if (!p.title || !String(p.title).trim()) return "El título es obligatorio";
  if (typeof p.price !== "number") return "El precio debe ser un número";
  return null;
}