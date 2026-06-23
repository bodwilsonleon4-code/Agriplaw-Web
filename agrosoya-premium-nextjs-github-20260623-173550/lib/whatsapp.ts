import { clientConfig } from "@/config/client";

export function buildWhatsappUrl(message: string) {
  const number = clientConfig.contact.whatsappNumber;
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildQuoteMessage(input: {
  contactName: string;
  clientType: string;
  productName: string;
  volumeTm: number;
  destination: string;
  min: number;
  max: number;
  leadTimeDays: number;
}) {
  return [
    "Nueva pre-cotizacion desde la web",
    `Cliente: ${input.contactName}`,
    `Tipo: ${input.clientType}`,
    `Producto: ${input.productName}`,
    `Volumen: ${input.volumeTm} TM`,
    `Destino: ${input.destination}`,
    `Rango estimado: USD ${input.min} - ${input.max}`,
    `Lead time estimado: ${input.leadTimeDays} dias`
  ].join("\n");
}
