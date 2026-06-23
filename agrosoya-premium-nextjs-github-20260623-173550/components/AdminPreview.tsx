const kpis = [
  ["Cotizaciones del mes", "42"],
  ["Pipeline estimado", "USD 184k"],
  ["TM disponibles", "1.280"],
  ["Lead time promedio", "5 dias"]
];

const quotes = [
  ["Nueva", "Grano de soya", "80 TM", "Montero"],
  ["En proceso", "Torta / harina", "35 TM", "Cochabamba"],
  ["Ganada", "Grano de soya", "120 TM", "Santa Cruz"]
];

export function AdminPreview() {
  return (
    <section className="mx-auto w-[min(1180px,calc(100%-36px))] py-24">
      <p className="mb-3 text-sm font-black uppercase text-wheat">Panel administrativo</p>
      <h2 className="max-w-3xl text-4xl font-black leading-tight text-forest md:text-5xl">
        Dashboard pensado para stock, lotes y ventas.
      </h2>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {kpis.map(([label, value]) => (
          <article key={label} className="rounded-lg border border-forest/15 bg-white p-5 shadow-[0_12px_32px_rgba(27,67,50,.06)]">
            <span className="text-sm font-bold text-ink/55">{label}</span>
            <strong className="mt-2 block text-2xl font-black text-forest">{value}</strong>
          </article>
        ))}
      </div>
      <div className="mt-4 overflow-hidden rounded-lg border border-forest/15 bg-white">
        <table className="w-full border-collapse text-left text-sm">
          <thead className="bg-[#EAF2EC] text-forest">
            <tr>
              <th className="p-4">Estado</th>
              <th className="p-4">Producto</th>
              <th className="p-4">Volumen</th>
              <th className="p-4">Destino</th>
            </tr>
          </thead>
          <tbody>
            {quotes.map((row) => (
              <tr key={row.join("-")} className="border-t border-forest/10">
                {row.map((cell) => (
                  <td key={cell} className="p-4">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
