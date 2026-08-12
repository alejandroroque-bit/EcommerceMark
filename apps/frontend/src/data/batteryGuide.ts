import { getProductById, type Product } from "./products";

export interface BatteryFit {
  model: string;
  year: string;
  batteryIds: number[];
}

export interface BatteryGuideBrand {
  brand: string;
  fits: BatteryFit[];
}

export const batteryGuide: BatteryGuideBrand[] = [
  {
    brand: "CHANGAN",
    fits: [
      { model: "ALSVIN", year: "2020 - ACTUALIDAD", batteryIds: [5] },
      { model: "CS15", year: "2020 - ACTUALIDAD", batteryIds: [5] },
      { model: "CS35", year: "2020 - ACTUALIDAD", batteryIds: [7, 50] },
      { model: "CS55", year: "2020 - 2023", batteryIds: [7, 50] },
      { model: "CS55", year: "2024 - ACTUALIDAD", batteryIds: [61] },
      { model: "CX70", year: "2020 - ACTUALIDAD", batteryIds: [7] },
      { model: "UNIT", year: "2020 - ACTUALIDAD", batteryIds: [7, 50] },
    ],
  },
  {
    brand: "CHERY",
    fits: [
      { model: "TIGGO 2", year: "2017 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "TIGGO 4", year: "2018 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "TIGGO 7", year: "2018 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "TIGGO 8", year: "2020 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "TIGGO 8 PRO", year: "2020 - ACTUALIDAD", batteryIds: [3, 36, 62] },
      { model: "TIGGO 8 PRO HYBRID", year: "2020 - ACTUALIDAD", batteryIds: [48] },
    ],
  },
  {
    brand: "CHEVROLET",
    fits: [
      { model: "PRISMA", year: "2016 - ACTUALIDAD", batteryIds: [41] },
      { model: "JOY", year: "2016 - ACTUALIDAD", batteryIds: [41] },
      { model: "ONIX JOY", year: "2016 - ACTUALIDAD", batteryIds: [41] },
      { model: "ONIX", year: "2016 - ACTUALIDAD", batteryIds: [3, 36, 62] },
      { model: "SPIN", year: "2010 - ACTUALIDAD", batteryIds: [19, 49] },
      { model: "SONIC", year: "2010 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "TRACKER", year: "2010 - ACTUALIDAD", batteryIds: [3, 36, 62] },
    ],
  },
  {
    brand: "DFSK",
    fits: [
      { model: "GLORY 500", year: "2020 - ACTUALIDAD", batteryIds: [33, 48] },
      { model: "GLORY 560", year: "2018 - ACTUALIDAD", batteryIds: [20, 55] },
      { model: "GLORY 580", year: "2016 - ACTUALIDAD", batteryIds: [21, 27, 56] },
      { model: "GLORY 300", year: "2017 - ACTUALIDAD", batteryIds: [4, 8, 48] },
    ],
  },
  {
    brand: "GEELY",
    fits: [
      { model: "GX3", year: "2019 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "COOLRAY", year: "2021 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "OKAVANGO", year: "2022-2024", batteryIds: [1, 35, 61] },
      { model: "OKAVANGO", year: "2025 - ACTUALIDAD", batteryIds: [3, 36, 62] },
      { model: "AZKARRA", year: "2022-ACTUALIDAD", batteryIds: [1, 35, 61] },
      { model: "EMGRAND", year: "2024 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "CITYRAY", year: "2023 - ACTUALIDAD", batteryIds: [3, 36, 62] },
      { model: "STARRAY", year: "2024 - ACTUALIDAD", batteryIds: [3, 36, 62] },
    ],
  },
  {
    brand: "HONDA",
    fits: [
      { model: "CRV", year: "2018 - 2022", batteryIds: [4, 8, 48] },
      { model: "CRV", year: "2023 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "WRV", year: "2018 - ACTUALIDAD", batteryIds: [4, 8, 48] },
      { model: "HRV", year: "2018 - ACTUALIDAD", batteryIds: [4, 8, 48] },
      { model: "CIVIC", year: "2000 - ACTUALIDAD", batteryIds: [4, 8, 48] },
      { model: "PILOT", year: "2018 - 2020", batteryIds: [28, 57] },
      { model: "PILOT", year: "2021 - ACTUALIDAD", batteryIds: [3, 36, 62] },
    ],
  },
  {
    brand: "HYUNDAI",
    fits: [
      { model: "I10", year: "TODOS LOS AÑOS", batteryIds: [23, 47] },
      { model: "VERNA", year: "TODOS LOS AÑOS", batteryIds: [4, 8, 48] },
      { model: "ACCENT", year: "2000-2015", batteryIds: [20, 55] },
      { model: "ACCENT", year: "2016-2023", batteryIds: [19, 49, 60] },
      { model: "ELANTRA", year: "2000-2015", batteryIds: [20, 55] },
      { model: "ELANTRA", year: "2016-2023", batteryIds: [19, 49, 60] },
      { model: "CRETA", year: "2000-2019", batteryIds: [20, 55] },
      { model: "CRETA", year: "2020 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "TUCSON", year: "1994 - 2015", batteryIds: [20, 55] },
      { model: "TUCSON", year: "2016-ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "SANTA FE", year: "1994 - 2015", batteryIds: [20, 55] },
      { model: "SANTA FE", year: "2016-ACTUALIDAD", batteryIds: [3, 36, 62] },
      { model: "STARIA", year: "2022 - ACTUALIDAD", batteryIds: [64] },
      { model: "VENUE", year: "2019 - ACTUALIDAD", batteryIds: [19, 49, 60] },
    ],
  },
  {
    brand: "KIA",
    fits: [
      { model: "PICANTO", year: "TODOS LOS AÑOS", batteryIds: [23, 47] },
      { model: "SOLUTO", year: "TODOS LOS AÑOS", batteryIds: [4, 8, 48] },
      { model: "RIO", year: "2000-2015", batteryIds: [20, 55] },
      { model: "RIO", year: "2016-2023", batteryIds: [19, 49, 60] },
      { model: "CERATO", year: "2000-2015", batteryIds: [20, 55] },
      { model: "CERATO", year: "2016-2023", batteryIds: [19, 49, 60] },
      { model: "SELTOS", year: "2020 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "CARENS", year: "2022 - ACTUALIDAD", batteryIds: [19, 49, 60] },
      { model: "SPORTAGE", year: "1994 - 2015", batteryIds: [20, 55] },
      { model: "SPORTAGE", year: "2016-ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "SORENTO", year: "1994 - 2015", batteryIds: [20, 55] },
      { model: "SORENTO", year: "2016-ACTUALIDAD", batteryIds: [3, 36, 62] },
      { model: "K3", year: "2023-ACTUALIDAD", batteryIds: [19, 49, 60] },
      { model: "K5", year: "2023-ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
    ],
  },
  {
    brand: "MAZDA",
    fits: [
      { model: "CX3", year: "2015 - ACTUALIDAD", batteryIds: [55] },
      { model: "CX5", year: "2015 - ACTUALIDAD", batteryIds: [55] },
      { model: "CX9", year: "2015 - ACTUALIDAD", batteryIds: [55] },
      { model: "3", year: "2015 - ACTUALIDAD", batteryIds: [55] },
    ],
  },
  {
    brand: "NISSAN",
    fits: [
      { model: "VERSA", year: "2020 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "SENTRA", year: "2020 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "KICKS", year: "2020 - ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "FRONTIER", year: "2020 - ACTUALIDAD", batteryIds: [28, 57] },
    ],
  },
  {
    brand: "TOYOTA",
    fits: [
      { model: "AGYA", year: "2019-ACTUALIDAD", batteryIds: [17, 23, 47] },
      { model: "YARIS", year: "2000-2023", batteryIds: [4, 8, 48] },
      { model: "YARIS", year: "2023-ACTUALIDAD", batteryIds: [17, 23, 47] },
      { model: "RUSH", year: "2018-ACTUALIDAD", batteryIds: [18, 24, 47] },
      { model: "AVANZA", year: "2018-2023", batteryIds: [18, 24, 47] },
      { model: "AVANZA", year: "2023-ACTUALIDAD", batteryIds: [17, 23, 47] },
      { model: "RAIZE", year: "2022-ACTUALIDAD", batteryIds: [17, 23, 47] },
      { model: "YARIS CROSS", year: "2023-ACTUALIDAD", batteryIds: [17, 47] },
      { model: "COROLLA CROSS", year: "2021-ACTUALIDAD", batteryIds: [19, 49] },
      { model: "FORTUNER", year: "2000-2015", batteryIds: [28, 57] },
      { model: "FORTUNER", year: "2016-ACTUALIDAD", batteryIds: [3, 36, 62] },
      { model: "RAV4", year: "2000-2018", batteryIds: [20, 55] },
      { model: "RAV4", year: "2019-ACTUALIDAD", batteryIds: [1, 6, 35, 61] },
      { model: "COROLLA", year: "2000-2013", batteryIds: [20, 55] },
      { model: "COROLLA", year: "2014-2018", batteryIds: [4, 8, 48] },
      { model: "COROLLA", year: "2019-ACTUALIDAD", batteryIds: [19, 49] },
    ],
  },
];

export function findBattery(
  brand: string,
  model: string,
  yearRange: string
): Product[] | null {
  const b = batteryGuide.find((x) => x.brand === brand);
  if (!b) return null;
  const fit = b.fits.find(
    (f) => f.model === model && f.year.toLowerCase() === yearRange.toLowerCase()
  );
  if (!fit) return null;
  return fit.batteryIds
    .map((id) => getProductById(String(id)))
    .filter((p): p is Product => Boolean(p));
}

export function getBrands(): string[] {
  return batteryGuide.map((b) => b.brand);
}

export function getModels(brand: string): string[] {
  const b = batteryGuide.find((x) => x.brand === brand);
  if (!b) return [];
  return b.fits.map((f) => f.model).filter((m, i, arr) => arr.indexOf(m) === i);
}

export function getYears(brand: string, model: string): string[] {
  const b = batteryGuide.find((x) => x.brand === brand);
  if (!b) return [];
  return b.fits.filter((f) => f.model === model).map((f) => f.year);
}
