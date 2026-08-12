import { dpm3SmfProducts } from "./dpm3smf";
import { dpm3EfbProducts } from "./dpm3efb";
import { globalSmfProducts } from "./globalsmf";
import { globalEfbProducts } from "./globalefb";
import { globalAgmProducts } from "./globalagm";

export interface SpecsGroup {
  group: string;
  rows: { label: string; value: string }[];
}

export interface Product {
  id: number;
  images: string[];
  specsImage?: string;
  sku: string;
  specs: string;
  price: number;
  oldPrice: number;
  title: string;
  titleParts: { brand: string; model: string };
  description: string;
  badges: string[];
  breadcrumbs: string;
  specsGroups?: SpecsGroup[];
  pdfUrl?: string;
}

export const products: Product[] = [
  ...dpm3SmfProducts,
  ...dpm3EfbProducts,
  ...globalSmfProducts,
  ...globalEfbProducts,
  ...globalAgmProducts,
];

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === Number(id));
}
