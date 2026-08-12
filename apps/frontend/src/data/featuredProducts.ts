import { products } from "./products";

const byId = (id: number) => products.find((p) => p.id === id)!;

export const featuredProducts = [byId(5), byId(6), byId(23), byId(8)];
