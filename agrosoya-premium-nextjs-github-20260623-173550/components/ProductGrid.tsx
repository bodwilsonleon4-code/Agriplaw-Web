import { products } from "@/lib/data";
import type { StockStatus } from "@/lib/types";

function statusLabel(status: StockStatus) {
  return {
    disponible: "Disponible",
    por_cosechar: "Por cosechar",
    agotado: "Agotado"
  }[status];
}

function statusClass(status: StockStatus) {
  return {
    disponible: "bg-[#2E9E5B] text-white",
    por_cosechar: "bg-[#D9A441] text-[#2c1c04]",
    agotado: "bg-[#DFDFD7] text-earth"
  }[status];
}

export function ProductGrid() {
  return (
    <section id="productos" className="mx-auto grid w-[min(1180px,calc(100%-36px))] gap-4 py-20 md:grid-cols-4">
      {products.map((product, index) => (
        <article
          key={product.id}
          className={`flex min-h-80 flex-col justify-end rounded-lg border border-forest/15 p-6 shadow-[0_12px_32px_rgba(27,67,50,.08)] ${
            index === 0
              ? "bg-gradient-to-br from-forest to-field text-white md:col-span-2"
              : "bg-white text-ink"
          }`}
        >
          <span className={`mb-auto w-fit rounded-full px-3 py-1 text-xs font-black ${statusClass(product.stockStatus)}`}>
            {statusLabel(product.stockStatus)}
          </span>
          <h3 className="mt-8 text-2xl font-black">{product.name}</h3>
          <p className={index === 0 ? "mt-3 text-white/75" : "mt-3 text-ink/65"}>
            {product.shortDescription}
          </p>
          <small className="mt-5 font-black">Desde {product.minVolumeTm} TM</small>
        </article>
      ))}
    </section>
  );
}
