import type { Metadata } from "next";
import { SalaPanel } from "@/components/sala-panel";
import { salas } from "@/data/salas";

export const metadata: Metadata = {
  title: "Salas",
  description:
    "Conoce las salas de Casavi: Nube modular, Tokio en herradura, Cielo y Cubo de 3 metros. Nube y Tokio desde $12,999.",
  alternates: { canonical: "/salas" },
};

export default function SalasPage() {
  return (
    <>
      <h1 className="wrap py-12 text-4xl sm:py-16 sm:text-6xl">Salas</h1>
      <div className="grid md:grid-cols-2">
        {salas.map((sala) => (
          <SalaPanel key={sala.slug} sala={sala} titulo="h2" />
        ))}
      </div>
    </>
  );
}
