export type StockStatus = "disponible" | "por_cosechar" | "agotado";
export type ClientType = "mayorista" | "minorista" | "exportador";

export interface Product {
  id: string;
  slug: string;
  line: string;
  name: string;
  shortDescription: string;
  stockStatus: StockStatus;
  nextHarvestDate?: string;
  referencePriceMinUsd: number;
  referencePriceMaxUsd: number;
  minVolumeTm: number;
}

export interface LotTraceability {
  code: string;
  productName: string;
  originZone: string;
  harvestDate: string;
  humidityPct: number;
  proteinPct: number;
  oilPct: number;
  certificates: Array<{
    title: string;
    issuedBy: string;
    issuedAt: string;
  }>;
}
