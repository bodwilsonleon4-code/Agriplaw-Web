import { AdminPreview } from "@/components/AdminPreview";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { QuoteCalculator } from "@/components/QuoteCalculator";
import { SiteHeader } from "@/components/SiteHeader";
import { TraceabilityPanel } from "@/components/TraceabilityPanel";
import { clientConfig } from "@/config/client";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <section className="grid border-b border-forest/15 md:grid-cols-4">
          {["Analisis de grano", "Trazabilidad por lote", "Despacho nacional", "Mercosur · CAN"].map((item) => (
            <div key={item} className="border-forest/15 bg-bone p-6 text-center font-black text-forest md:border-r">
              {item}
            </div>
          ))}
        </section>
        <section className="mx-auto grid w-[min(1180px,calc(100%-36px))] gap-10 py-24 md:grid-cols-[1.1fr_.9fr]">
          <div>
            <p className="mb-3 text-sm font-black uppercase text-wheat">Estrategia B2B / B2C</p>
            <h2 className="text-4xl font-black leading-tight text-forest md:text-5xl">
              Compra por producto, volumen y disponibilidad real.
            </h2>
          </div>
          <p className="text-lg text-ink/65">
            La propuesta prioriza pruebas de confianza: capacidad, analisis, temporada y despacho.
            No promete atributos organicos o no-OGM sin certificacion real.
          </p>
        </section>
        <ProductGrid />
        <section id="calidad" className="mx-auto grid w-[min(1180px,calc(100%-36px))] gap-4 py-24 md:grid-cols-4">
          {[
            ["12.4%", "humedad promedio objetivo"],
            ["38%", "proteina referencial por lote"],
            ["19%", "aceite referencial por lote"],
            ["QR", "ficha publica verificable"]
          ].map(([value, label]) => (
            <article key={label} className="rounded-lg border border-forest/15 bg-white p-6 shadow-[0_12px_32px_rgba(27,67,50,.06)]">
              <strong className="block text-4xl font-black text-forest">{value}</strong>
              <span className="mt-2 block text-ink/65">{label}</span>
            </article>
          ))}
        </section>
        <TraceabilityPanel />
        <QuoteCalculator />
        <AdminPreview />
      </main>
      <footer id="contacto" className="grid gap-6 bg-forest px-6 py-14 text-bone md:grid-cols-[1.3fr_1fr_auto] md:px-12">
        <div>
          <h2 className="text-3xl font-black">{clientConfig.brand.name}</h2>
          <p className="mt-3 max-w-xl text-bone/75">{clientConfig.brand.tagline}</p>
        </div>
        <address className="not-italic text-bone/75">
          {clientConfig.contact.address}
          <br />
          {clientConfig.contact.whatsappDisplay}
          <br />
          {clientConfig.contact.email}
        </address>
        <a className="h-fit rounded-lg bg-wheat px-5 py-3 text-center font-black text-white" href="#cotizar">
          Cotizar ahora
        </a>
      </footer>
    </>
  );
}
