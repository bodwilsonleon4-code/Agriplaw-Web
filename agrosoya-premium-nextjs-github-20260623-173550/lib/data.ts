import type { LotTraceability, Product } from "./types";

export const products: Product[] = [
  {
    id: "grano-soya",
    slug: "grano-de-soya",
    line: "grano",
    name: "Grano de soya",
    shortDescription: "Grano seleccionado para industria, alimento y comercializacion mayorista.",
    stockStatus: "disponible",
    referencePriceMinUsd: 355,
    referencePriceMaxUsd: 395,
    minVolumeTm: 10
  },
  {
    id: "torta-harina",
    slug: "torta-harina-de-soya",
    line: "harina",
    name: "Torta / harina de soya",
    shortDescription: "Materia prima de alto valor proteico para alimento balanceado.",
    stockStatus: "por_cosechar",
    nextHarvestDate: "2027-04-15",
    referencePriceMinUsd: 420,
    referencePriceMaxUsd: 465,
    minVolumeTm: 5
  },
  {
    id: "aceite-soya",
    slug: "aceite-de-soya",
    line: "aceite",
    name: "Aceite de soya",
    shortDescription: "Aceite de soya para canales comerciales e industriales.",
    stockStatus: "por_cosechar",
    nextHarvestDate: "2027-04-15",
    referencePriceMinUsd: 880,
    referencePriceMaxUsd: 980,
    minVolumeTm: 2
  },
  {
    id: "semilla-soya",
    slug: "semilla-de-soya",
    line: "semilla",
    name: "Semilla de soya",
    shortDescription: "Semilla orientada a productores bajo disponibilidad de campana.",
    stockStatus: "agotado",
    nextHarvestDate: "2027-04-30",
    referencePriceMinUsd: 520,
    referencePriceMaxUsd: 590,
    minVolumeTm: 1
  }
];

export const traceabilityLots: LotTraceability[] = [
  {
    code: "LOTE-2026-014",
    productName: "Grano de soya",
    originZone: "Norte Integrado, Santa Cruz",
    harvestDate: "2026-05-18",
    humidityPct: 12.4,
    proteinPct: 38.1,
    oilPct: 19.2,
    certificates: [
      {
        title: "Analisis de grano",
        issuedBy: "Laboratorio agricola local",
        issuedAt: "2026-05-22"
      },
      {
        title: "Control de lote y acopio",
        issuedBy: "AGROSOYA",
        issuedAt: "2026-05-23"
      }
    ]
  }
];
