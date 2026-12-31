import type { Metadata } from "next";
import { ProductoPanel } from "@/components/producto-panel";
import { salas } from "@/data/salas";

export const metadata: Metadata = {
  title: "Salas",
  description:
    "Compara las salas de Casavi: Nube $13,500, Tokio en herradura $14,000, Cielo $12,999 y Cubo $11,000. Entrega a domicilio.",
  alternates: { canonical: "/salas" },
};

export default function SalasPage() {
  return (
    <>
      <h1 className="wrap pt-8 pb-10 text-5xl sm:pt-12 sm:text-6xl">Salas</h1>
      <div className="wrap grid gap-x-8 gap-y-14 pb-20 md:grid-cols-2 sm:pb-28">
        {salas.map((sala) => (
          <ProductoPanel key={sala.slug} producto={sala} seccion="salas" titulo="h2" />
        ))}
      </div>
    </>
  );
}
