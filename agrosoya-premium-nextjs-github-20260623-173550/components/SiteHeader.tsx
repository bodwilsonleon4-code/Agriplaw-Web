import Link from "next/link";
import { Leaf } from "lucide-react";

export function SiteHeader() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/30 bg-bone/85 px-5 py-4 backdrop-blur-xl md:px-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 font-black text-forest">
          <span className="grid size-10 place-items-center rounded-lg bg-forest text-bone">
            <Leaf size={20} aria-hidden="true" />
          </span>
          <span>AGROSOYA</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-bold text-forest md:flex">
          <Link href="#productos">Productos</Link>
          <Link href="#calidad">Calidad</Link>
          <Link href="#trazabilidad">Trazabilidad</Link>
          <Link href="#cotizar">Cotizar</Link>
          <Link href="#contacto">Contacto</Link>
        </nav>
        <Link
          href="#cotizar"
          className="rounded-lg bg-wheat px-4 py-3 text-sm font-black text-white shadow-premium"
        >
          Cotizar
        </Link>
      </div>
    </header>
  );
}
