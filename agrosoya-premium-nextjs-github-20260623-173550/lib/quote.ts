import { z } from "zod";
import { products } from "./data";

export const quoteSchema = z.object({
  clientType: z.enum(["mayorista", "minorista", "exportador"]),
  contactName: z.string().min(2).max(120),
  whatsapp: z.string().min(7).max(32),
  companyName: z.string().max(160).optional(),
  productId: z.string().min(1),
  volumeTm: z.coerce.number().positive(),
  destination: z.string().min(3).max(160),
  honeypot: z.string().max(0).optional()
});

export type QuoteInput = z.infer<typeof quoteSchema>;

export function estimateQuote(input: QuoteInput) {
  const product = products.find((item) => item.id === input.productId) ?? products[0];
  const destination = input.destination.toLowerCase();
  const logisticsMin = destination.includes("santa cruz") ? 180 : 520;
  const logisticsMax = logisticsMin * 1.35;
  const handlingDays = Math.ceil(input.volumeTm / 35);
  const baseLeadTime = destination.includes("santa cruz") ? 3 : 6;

  return {
    product,
    estimatedPriceMinUsd: Math.round(input.volumeTm * product.referencePriceMinUsd + logisticsMin),
    estimatedPriceMaxUsd: Math.round(input.volumeTm * product.referencePriceMaxUsd + logisticsMax),
    estimatedLeadTimeDays: baseLeadTime + handlingDays,
    warning:
      input.volumeTm < product.minVolumeTm
        ? `El volumen minimo sugerido para ${product.name} es ${product.minVolumeTm} TM.`
        : null
  };
}
