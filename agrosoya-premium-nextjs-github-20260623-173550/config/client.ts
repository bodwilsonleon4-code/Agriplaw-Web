export const clientConfig = {
  brand: {
    name: "AGROSOYA",
    legalName: "[NOMBRE LEGAL DE LA FINCA]",
    tagline: "Soya boliviana trazable, lista para despacho."
  },
  contact: {
    whatsappDisplay: "+591 70000000",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "59170000000",
    email: "ventas@agrosoya.com",
    address: "Santa Cruz de la Sierra, Bolivia",
    hours: "Lunes a viernes, 08:00-18:00"
  },
  business: {
    defaultCurrency: "USD",
    defaultCountry: "Bolivia",
    exportMarketsPhase1: ["Comunidad Andina", "Mercosur"]
  },
  seo: {
    defaultTitle: "Productor de Soya en Santa Cruz | Venta Mayor y Menor",
    defaultDescription:
      "Soya boliviana seleccionada y trazable. Cotiza por mayor o menor en minutos. Distribucion confiable desde Santa Cruz."
  }
} as const;
