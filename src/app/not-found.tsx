import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1 className="text-4xl sm:text-5xl">Aquí no hay ninguna sala</h1>
      <p className="mt-5 text-lg text-ink-soft">La página que buscas no existe o cambió de dirección.</p>
      <Link href="/salas" className="btn mt-8 bg-walnut text-paper hover:bg-ink">
        Ver las salas
      </Link>
    </div>
  );
}
