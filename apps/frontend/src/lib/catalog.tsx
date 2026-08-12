"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  products as staticProducts,
  type Product,
  type SpecsGroup,
} from "@/data/products";
import { featuredProducts as staticFeatured } from "@/data/featuredProducts";
import {
  batteryGuide as staticGuide,
  type BatteryGuideBrand,
} from "@/data/batteryGuide";
import { supabase } from "@/lib/supabase";

export type CatalogStatus = "static" | "remote";

export interface CatalogState {
  products: Product[];
  featured: Product[];
  batteryGuide: BatteryGuideBrand[];
  status: CatalogStatus;
}

const initialState: CatalogState = {
  products: staticProducts,
  featured: staticFeatured,
  batteryGuide: staticGuide,
  status: "static",
};

const CatalogContext = createContext<CatalogState>(initialState);

interface ProductRow {
  id: number;
  category: string;
  images: string[];
  specs_image: string | null;
  sku: string;
  specs: string | null;
  price: number | string;
  old_price: number | string | null;
  title: string;
  brand: string | null;
  model: string | null;
  description: string | null;
  badges: string[];
  breadcrumbs: string | null;
  specs_groups: SpecsGroup[] | null;
  pdf_url: string | null;
}

interface FitRow {
  brand: string;
  model: string;
  year_range: string;
  battery_ids: number[];
}

function mapProduct(r: ProductRow): Product {
  return {
    id: r.id,
    images: Array.isArray(r.images) ? r.images : [],
    specsImage: r.specs_image ?? undefined,
    sku: r.sku,
    specs: r.specs ?? "",
    price: Number(r.price),
    oldPrice: r.old_price != null ? Number(r.old_price) : 0,
    title: r.title,
    titleParts: {
      brand: r.brand ?? "",
      model: r.model ?? "",
    },
    description: r.description ?? "",
    badges: Array.isArray(r.badges) ? r.badges : [],
    breadcrumbs: r.breadcrumbs ?? "",
    specsGroups: Array.isArray(r.specs_groups) ? r.specs_groups : undefined,
    pdfUrl: r.pdf_url ?? undefined,
  };
}

function mapGuide(rows: FitRow[]): BatteryGuideBrand[] {
  const brands = new Map<string, BatteryGuideBrand>();
  for (const r of rows) {
    const b = brands.get(r.brand) ?? { brand: r.brand, fits: [] };
    b.fits.push({
      model: r.model,
      year: r.year_range,
      batteryIds: Array.isArray(r.battery_ids) ? r.battery_ids : [],
    });
    brands.set(r.brand, b);
  }
  return [...brands.values()];
}

export function findBatteryIn(
  guide: BatteryGuideBrand[],
  products: Product[],
  brand: string,
  model: string,
  yearRange: string
): Product[] {
  const b = guide.find((x) => x.brand === brand);
  if (!b) return [];
  const fit = b.fits.find(
    (f) => f.model === model && f.year.toLowerCase() === yearRange.toLowerCase()
  );
  if (!fit) return [];
  return fit.batteryIds
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));
}

export function brandsOf(guide: BatteryGuideBrand[]): string[] {
  return guide.map((b) => b.brand);
}

export function modelsOf(guide: BatteryGuideBrand[], brand: string): string[] {
  const b = guide.find((x) => x.brand === brand);
  if (!b) return [];
  return b.fits.map((f) => f.model).filter((m, i, arr) => arr.indexOf(m) === i);
}

export function yearsOf(
  guide: BatteryGuideBrand[],
  brand: string,
  model: string
): string[] {
  const b = guide.find((x) => x.brand === brand);
  if (!b) return [];
  return b.fits.filter((f) => f.model === model).map((f) => f.year);
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<CatalogState>(initialState);

  useEffect(() => {
    if (!supabase) return;

    let active = true;

    async function load(): Promise<void> {
      try {
        const [pRes, fRes, gRes] = await Promise.all([
          supabase!.from("products").select("*").order("id"),
          supabase!
            .from("featured_products")
            .select("product_id")
            .order("position"),
          supabase!
            .from("battery_fits")
            .select("brand, model, year_range, battery_ids")
            .order("brand"),
        ]);
        if (pRes.error) throw pRes.error;
        if (fRes.error) throw fRes.error;
        if (gRes.error) throw gRes.error;

        const products = (pRes.data as ProductRow[]).map(mapProduct);
        const byId = new Map(products.map((p) => [p.id, p]));
        const featured = (fRes.data as { product_id: number }[])
          .map((f) => byId.get(f.product_id))
          .filter((p): p is Product => Boolean(p));

        if (!active) return;
        setState({
          products,
          featured,
          batteryGuide: mapGuide(gRes.data as FitRow[]),
          status: "remote",
        });
      } catch (err) {
        console.error("[catalog] No se pudo cargar de Supabase, usando datos locales:", err);
      }
    }

    void load();

    const channel = supabase
      .channel("catalog-live")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "products" },
        () => void load()
      )
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "featured_products" },
        () => void load()
      )
      .subscribe();

    return () => {
      active = false;
      void supabase!.removeChannel(channel);
    };
  }, []);

  return <CatalogContext.Provider value={state}>{children}</CatalogContext.Provider>;
}

export function useCatalog(): CatalogState {
  return useContext(CatalogContext);
}