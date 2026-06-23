"use client";

import { useMemo, useState } from "react";
import { products } from "@/lib/data";
import { buildQuoteMessage, buildWhatsappUrl } from "@/lib/whatsapp";

export function QuoteCalculator() {
  const [productId, setProductId] = useState(products[0].id);
  const [volumeTm, setVolumeTm] = useState(20);
  const [destination, setDestination] = useState("Santa Cruz");
  const [clientType, setClientType] = useState("mayorista");
  const [contactName, setContactName] = useState("Cliente");

  const estimate = useMemo(() => {
    const product = products.find((item) => item.id === productId) ?? products[0];
    const local = destination.toLowerCase().includes("santa cruz");
    const logisticsMin = local ? 180 : 520;
    const min = Math.round(volumeTm * product.referencePriceMinUsd + logisticsMin);
    const max = Math.round(volumeTm * product.referencePriceMaxUsd + logisticsMin * 1.35);
    const lead = (local ? 3 : 6) + Math.ceil(volumeTm / 35);
    const message = buildQuoteMessage({
      contactName,
      clientType,
      productName: product.name,
      volumeTm,
      destination,
      min,
      max,
      leadTimeDays: lead
    });

    return {
      product,
      min,
      max,
      lead,
      whatsappUrl: buildWhatsappUrl(message)
    };
  }, [clientType, contactName, destination, productId, volumeTm]);

  return (
    <section id="cotizar" className="mx-auto grid w-[min(1180px,calc(100%-36px))] gap-10 py-24 lg:grid-cols-[.9fr_1.1fr]">
      <div>
        <p className="mb-3 text-sm font-black uppercase text-wheat">Cotizador</p>
        <h2 className="text-4xl font-black leading-tight text-forest md:text-5xl">
          Calcula una pre-cotizacion en minutos.
        </h2>
        <p className="mt-5 text-lg text-ink/65">
          Rango referencial para calificar demanda. La cotizacion final depende de disponibilidad,
          destino, analisis de lote y confirmacion comercial.
        </p>
      </div>

      <div className="grid gap-4 rounded-lg border border-forest/15 bg-white p-6 shadow-premium">
        <label className="grid gap-2 text-sm font-black text-forest">
          Nombre
          <input className="rounded-lg border border-forest/15 px-4 py-3" value={contactName} onChange={(event) => setContactName(event.target.value)} />
        </label>
        <label className="grid gap-2 text-sm font-black text-forest">
          Tipo de cliente
          <select className="rounded-lg border border-forest/15 px-4 py-3" value={clientType} onChange={(event) => setClientType(event.target.value)}>
            <option value="mayorista">Mayorista</option>
            <option value="exportador">Exportador</option>
            <option value="minorista">Minorista</option>
          </select>
        </label>
        <label className="grid gap-2 text-sm font-black text-forest">
          Producto
          <select className="rounded-lg border border-forest/15 px-4 py-3" value={productId} onChange={(event) => setProductId(event.target.value)}>
            {products.map((product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-black text-forest">
          Volumen en TM
          <input className="rounded-lg border border-forest/15 px-4 py-3" type="number" min="1" value={volumeTm} onChange={(event) => setVolumeTm(Number(event.target.value))} />
        </label>
        <label className="grid gap-2 text-sm font-black text-forest">
          Destino
          <input className="rounded-lg border border-forest/15 px-4 py-3" value={destination} onChange={(event) => setDestination(event.target.value)} />
        </label>
        <div className="rounded-lg bg-[#F4EFE4] p-5 text-earth">
          <p className="font-black">
            USD {estimate.min.toLocaleString("es-BO")} - {estimate.max.toLocaleString("es-BO")}
          </p>
          <p>Despacho estimado: {estimate.lead} dias.</p>
          {volumeTm < estimate.product.minVolumeTm ? (
            <p className="mt-2 font-bold">Minimo sugerido: {estimate.product.minVolumeTm} TM.</p>
          ) : null}
        </div>
        <a className="rounded-lg bg-wheat px-5 py-3 text-center font-black text-white" href={estimate.whatsappUrl} target="_blank" rel="noreferrer">
          Continuar por WhatsApp
        </a>
      </div>
    </section>
  );
}
