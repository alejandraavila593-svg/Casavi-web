import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1 className="text-4xl sm:text-5xl">Aquí no hay ningún mueble</h1>
      <p className="mt-5 text-lg text-ink-soft">La página que buscas no existe o cambió de dirección.</p>
      <Link href="/" className="btn mt-8 bg-walnut text-paper hover:bg-ink">
        Ir al inicio
      </Link>
    </div>
  );
}
