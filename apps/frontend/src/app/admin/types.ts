export type Row = {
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
  specs_groups: unknown;
  pdf_url: string | null;
};

export interface FormState {
  id?: number;
  category: string;
  sku: string;
  title: string;
  brand: string;
  model: string;
  price: string;
  old_price: string;
  specs: string;
  description: string;
  breadcrumbs: string;
  badges: string;
  images: string;
  specs_image: string;
  pdf_url: string;
  specs_groups: string;
}

export type SpecsRow = { label: string; value: string };
export type SpecsGroup = { group: string; rows: SpecsRow[] };

export const CATEGORIES = [
  "dpm3-smf",
  "dpm3-efb",
  "global-smf",
  "global-efb",
  "global-agm",
] as const;