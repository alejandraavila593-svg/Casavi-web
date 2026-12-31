import type { Metadata } from "next";
import { productosAsesor } from "@/asesor/productos";
import { Asesor } from "@/components/asesor";

export const metadata: Metadata = {
  title: "Asesor de Decoración",
  description:
    "Responde cuatro preguntas sobre tu espacio, estilo, color y presupuesto, y descubre qué salas y comedores de Casavi van contigo.",
  alternates: { canonical: "/asesor" },
};

export default function AsesorPage() {
  return <Asesor productos={productosAsesor} titulo="h1" />;
}
