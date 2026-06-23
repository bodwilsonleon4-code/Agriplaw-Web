import { QrCode, ShieldCheck } from "lucide-react";
import { traceabilityLots } from "@/lib/data";

export function TraceabilityPanel() {
  const lot = traceabilityLots[0];

  return (
    <section id="trazabilidad" className="mx-auto w-[min(1180px,calc(100%-36px))] py-24">
      <div className="grid gap-8 rounded-lg bg-forest p-8 text-white md:grid-cols-[.9fr_1.1fr] md:p-10">
        <div>
          <p className="mb-3 text-sm font-black uppercase text-wheat">Trazabilidad por QR</p>
          <h2 className="text-4xl font-black leading-tight md:text-5xl">Cada lote puede probar su origen.</h2>
          <p className="mt-5 text-white/75">
            La ficha publica muestra origen, fecha de cosecha, analisis de grano y certificados.
            Es el punto de confianza para compradores B2B y exportacion.
          </p>
        </div>
        <div className="grid gap-4 rounded-lg bg-white p-6 text-ink">
          <div className="flex items-center gap-3 text-forest">
            <QrCode aria-hidden="true" />
            <strong>{lot.code}</strong>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Metric label="Producto" value={lot.productName} />
            <Metric label="Origen" value={lot.originZone} />
            <Metric label="Humedad" value={`${lot.humidityPct}%`} />
            <Metric label="Proteina" value={`${lot.proteinPct}%`} />
            <Metric label="Aceite" value={`${lot.oilPct}%`} />
            <Metric label="Cosecha" value={lot.harvestDate} />
          </div>
          <div className="rounded-lg bg-bone p-4">
            <div className="mb-2 flex items-center gap-2 font-black text-forest">
              <ShieldCheck aria-hidden="true" size={18} />
              Certificados
            </div>
            <ul className="space-y-1 text-sm text-ink/70">
              {lot.certificates.map((certificate) => (
                <li key={certificate.title}>
                  {certificate.title} · {certificate.issuedBy} · {certificate.issuedAt}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-forest/10 p-3">
      <span className="block text-xs font-black uppercase text-wheat">{label}</span>
      <strong className="text-forest">{value}</strong>
    </div>
  );
}
