import type { FormState, Row } from "./types";

const FOLDER_BY_CATEGORY: Record<string, string> = {
  "dpm3-smf": "PRODUCTOS/DPM3/SMF",
  "dpm3-efb": "PRODUCTOS/DPM3/EFB",
  "global-smf": "PRODUCTOS/GLOBAL/SMF",
  "global-efb": "PRODUCTOS/GLOBAL/EFB",
  "global-agm": "PRODUCTOS/GLOBAL/AGM",
};

export function emptyForm(): FormState {
  return {
    category: "dpm3-smf",
    sku: "",
    title: "",
    brand: "DPM3 SMF",
    model: "",
    price: "",
    old_price: "",
    specs: "",
    description: "",
    breadcrumbs: "",
    badges: "",
    images: "",
    specs_image: "",
    pdf_url: "",
    specs_groups: "",
  };
}

export function rowToForm(r: Row): FormState {
  return {
    id: r.id,
    category: r.category,
    sku: r.sku,
    title: r.title,
    brand: r.brand ?? "",
    model: r.model ?? "",
    price: r.price != null ? String(r.price) : "",
    old_price: r.old_price != null ? String(r.old_price) : "",
    specs: r.specs ?? "",
    description: r.description ?? "",
    breadcrumbs: r.breadcrumbs ?? "",
    badges: Array.isArray(r.badges) ? r.badges.join(", ") : "",
    images: Array.isArray(r.images) ? r.images.join("\n") : "",
    specs_image: r.specs_image ?? "",
    pdf_url: r.pdf_url ?? "",
    specs_groups: r.specs_groups ? JSON.stringify(r.specs_groups, null, 2) : "",
  };
}

export function formToPayload(f: FormState) {
  let specsGroups: unknown = null;
  try {
    const v = JSON.parse(f.specs_groups || "null");
    specsGroups = Array.isArray(v) ? v : null;
  } catch {
    specsGroups = null;
  }
  return {
    category: f.category,
    sku: f.sku.trim(),
    title: f.title.trim(),
    brand: f.brand.trim() || null,
    model: f.model.trim() || null,
    price: f.price ? Number(f.price) : 0,
    old_price: f.old_price ? Number(f.old_price) : null,
    specs: f.specs.trim() || null,
    description: f.description || null,
    breadcrumbs: f.breadcrumbs || null,
    badges: f.badges.split(",").map((s) => s.trim()).filter(Boolean),
    images: f.images.split("\n").map((s) => s.trim()).filter(Boolean),
    specs_image: f.specs_image.trim() || null,
    pdf_url: f.pdf_url.trim() || null,
    specs_groups: specsGroups,
  };
}

export function folderOf(f: FormState): string {
  const slug = f.sku.trim().replace(/[\\:*?"<>|#%{}\^~\[\]]/g, "-") || "sin-sku";
  return `${FOLDER_BY_CATEGORY[f.category] ?? "PRODUCTOS"}/${slug}`;
}