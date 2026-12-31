import type { Metadata } from "next";
import { ProductoPanel } from "@/components/producto-panel";
import { comedores } from "@/data/comedores";

export const metadata: Metadata = {
  title: "Comedores",
  description:
    "Comedores de madera con 6 sillas: Ovalado $19,800 y Redondo $22,000. Elige enchapado y tapiz, con entrega a domicilio.",
  alternates: { canonical: "/comedores" },
};

export default function ComedoresPage() {
  return (
    <>
      <div className="wrap pt-8 pb-10 sm:pt-12">
        <h1 className="text-5xl sm:text-6xl">Comedores</h1>
        <p className="mt-4 max-w-xl text-lg text-ink-soft">
          Los precios incluyen la mesa y seis sillas. Tú eliges el enchapado y el color del tapiz.
        </p>
      </div>
      <div className="wrap grid gap-x-8 gap-y-14 pb-20 sm:pb-28 md:grid-cols-2">
        {comedores.map((comedor) => (
          <ProductoPanel key={comedor.slug} producto={comedor} seccion="comedores" titulo="h2" />
        ))}
      </div>
    </>
  );
}
