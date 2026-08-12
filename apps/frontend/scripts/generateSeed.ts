import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { products, type Product } from "../src/data/products";
import { batteryGuide, type BatteryGuideBrand } from "../src/data/batteryGuide";
import { featuredProducts } from "../src/data/featuredProducts";

function sqlText(v: unknown): string | null {
  if (v === undefined || v === null) return null;
  return "'" + String(v).replace(/'/g, "''") + "'";
}

function sqlJson(v: unknown): string | null {
  if (v === undefined || v === null) return null;
  return "'" + String(JSON.stringify(v)).replace(/'/g, "''") + "'::jsonb";
}

function categoryOf(p: Product): string {
  const brandBase = p.titleParts.brand.split(" ")[0].toLowerCase();
  const tech = p.titleParts.brand.includes("AGM")
    ? "agm"
    : p.titleParts.brand.includes("EFB")
      ? "efb"
      : "smf";
  return `${brandBase}-${tech}`;
}

function productValues(p: Product): string {
  const cols: string[] = [
    String(p.id),
    sqlText(categoryOf(p))!,
    sqlJson(p.images)!,
    sqlText(p.specsImage) ?? "NULL",
    sqlText(p.sku)!,
    sqlText(p.specs) ?? "NULL",
    String(p.price),
    p.oldPrice != null ? String(p.oldPrice) : "NULL",
    sqlText(p.title)!,
    sqlText(p.titleParts.brand) ?? "NULL",
    sqlText(p.titleParts.model) ?? "NULL",
    sqlText(p.description) ?? "NULL",
    sqlJson(p.badges)!,
    sqlText(p.breadcrumbs) ?? "NULL",
    sqlJson(p.specsGroups) ?? "NULL",
    sqlText(p.pdfUrl) ?? "NULL",
  ];
  return `(${cols.join(", ")})`;
}

function fitValues(b: BatteryGuideBrand): string[] {
  return b.fits.map((f) => {
    const ids = f.batteryIds.length ? `ARRAY[${f.batteryIds.join(", ")}]` : `ARRAY[]::integer[]`;
    return `(${sqlText(b.brand)}, ${sqlText(f.model)}, ${sqlText(f.year)}, ${ids})`;
  });
}

const productsSql = products.map(productValues).join(",\n  ");
const fitsSql = batteryGuide.flatMap(fitValues).join(",\n  ");
const featuredSql = featuredProducts
  .map((p, i) => `(${p.id}, ${i + 1})`)
  .join(",\n  ");

const stamp = new Date().toISOString();

const seed = `-- ============================================================
-- DPM3 Ecommerce · Seed (generado automaticamente el ${stamp})
-- Origen: apps/frontend/src/data
-- ============================================================

begin;

truncate public.products restart identity cascade;
truncate public.battery_fits restart identity;
truncate public.featured_products restart identity;

insert into public.products
  (id, category, images, specs_image, sku, specs, price, old_price,
   title, brand, model, description, badges, breadcrumbs, specs_groups, pdf_url)
values
  ${productsSql};

insert into public.battery_fits (brand, model, year_range, battery_ids)
values
  ${fitsSql};

insert into public.featured_products (product_id, position)
values
  ${featuredSql};

commit;
`;

const outDir = path.resolve(__dirname, "../../../supabase");
mkdirSync(outDir, { recursive: true });
const outFile = path.join(outDir, "seed.sql");
writeFileSync(outFile, seed, "utf8");

console.log(`Productos: ${products.length}`);
console.log(`Guia: ${batteryGuide.flatMap((b) => b.fits).length} coincidencias`);
console.log(`Destacados: ${featuredProducts.length}`);
console.log(`Seed escrito en ${outFile}`);