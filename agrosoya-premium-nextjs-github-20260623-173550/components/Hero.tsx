import Image from "next/image";
import Link from "next/link";

const stats = [
  ["2.800", "hectareas"],
  ["9.200", "TM/campana"],
  ["18", "anos"],
  ["140", "clientes"]
];

export function Hero() {
  return (
    <section className="relative grid min-h-[92vh] items-end overflow-hidden">
      <Image
        src="/images/hero-soya-santa-cruz.png"
        alt="Campo de soya con cosechadora, silos y camion logistico"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,31,24,.94),rgba(10,31,24,.72)_36%,rgba(10,31,24,.12)_76%),linear-gradient(0deg,rgba(10,31,24,.62),transparent_48%)]" />
      <div className="relative mx-auto w-[min(1180px,calc(100%-36px))] pb-14 pt-36 text-white">
        <p className="mb-3 text-sm font-black uppercase text-wheat">Santa Cruz de la Sierra · Bolivia</p>
        <h1 className="max-w-4xl text-5xl font-black leading-[1.02] md:text-7xl">
          Soya boliviana lista para tu planta y tu mesa.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/85 md:text-2xl">
          Del campo cruceno al despacho a tiempo. Grano seleccionado, trazable y disponible por
          mayor y menor, con cotizacion en minutos.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="#cotizar" className="rounded-lg bg-wheat px-5 py-3 font-black text-white">
            Cotiza tu volumen
          </Link>
          <Link href="#productos" className="rounded-lg bg-white/95 px-5 py-3 font-black text-forest">
            Ver productos
          </Link>
        </div>
        <dl className="mt-12 grid max-w-4xl grid-cols-2 gap-3 md:grid-cols-4">
          {stats.map(([value, label]) => (
            <div key={label} className="rounded-lg border border-white/20 bg-white/10 p-5 backdrop-blur">
              <dt className="text-3xl font-black tabular-nums">{value}</dt>
              <dd className="text-white/75">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
