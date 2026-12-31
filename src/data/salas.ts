import type { StaticImageData } from "next/image";
import cielo from "@/assets/cielo.jpg";
import cubo from "@/assets/cubo.jpg";
import nubeArena from "@/assets/nube-arena.jpg";
import nubeArenaModulo from "@/assets/nube-arena-modulo.jpg";
import nubeMarmol from "@/assets/nube-marmol.jpg";
import nubeMarmolModulo from "@/assets/nube-marmol-modulo.jpg";
import tokio from "@/assets/tokio.jpg";

export type Sala = {
  slug: string;
  nombre: string;
  resumen: string;
  descripcion: string;
  detalles: { etiqueta: string; valor: string }[];
  /** Precio público "desde", en pesos. Sin valor = se cotiza. */
  precioDesde?: number;
  imagen: StaticImageData;
  alt: string;
  /** Clases del color de estudio de cada sala. */
  panel: string;
};

export const salas: Sala[] = [
  {
    slug: "nube",
    nombre: "Nube",
    resumen: "Modular, redonda y muy acolchada. Crece con un módulo extra.",
    descripcion:
      "Asientos y respaldos redondeados que forman una sola pieza. Elige el tono y, si necesitas más lugar, súmale un módulo extra.",
    detalles: [
      { etiqueta: "Tonos", valor: "Arena y mármol" },
      { etiqueta: "Configuración", valor: "Estándar o con módulo extra" },
    ],
    precioDesde: 12999,
    imagen: nubeArena,
    alt: "Sala Nube en tono arena sobre fondo azul",
    panel: "bg-sky text-ink",
  },
  {
    slug: "tokio",
    nombre: "Tokio",
    resumen: "En herradura, para que todos queden de frente.",
    descripcion:
      "Una sala en forma de herradura que rodea la mesa de centro y junta a todos en la misma conversación.",
    detalles: [
      { etiqueta: "Tono", valor: "Negro" },
      { etiqueta: "Configuración", valor: "Herradura" },
    ],
    precioDesde: 12999,
    imagen: tokio,
    alt: "Sala Tokio negra en forma de herradura sobre fondo rojo",
    panel: "bg-brick text-white",
  },
  {
    slug: "cielo",
    nombre: "Cielo",
    resumen: "Ligera a la vista, suave al sentarte.",
    descripcion:
      "Una sala de líneas suaves para espacios donde quieres comodidad sin saturar el cuarto. Pregunta por los tonos y medidas disponibles.",
    detalles: [{ etiqueta: "Tonos y medidas", valor: "Se confirman al cotizar" }],
    imagen: cielo,
    alt: "Sala Cielo azul sobre fondo rosa claro",
    panel: "bg-blush text-ink",
  },
  {
    slug: "cubo",
    nombre: "Cubo",
    resumen: "Tres metros de líneas rectas.",
    descripcion:
      "Cojines cuadrados y brazos rectos en tres metros de largo. Para la pared grande que lleva tiempo pidiendo algo.",
    detalles: [
      { etiqueta: "Largo", valor: "3 metros" },
      { etiqueta: "Tonos", valor: "Se confirman al cotizar" },
    ],
    imagen: cubo,
    alt: "Sala Cubo verde de tres metros sobre fondo amarillo",
    panel: "bg-mustard text-ink",
  },
];

export const getSala = (slug: string) => salas.find((sala) => sala.slug === slug);

export const tonosNube = [
  { id: "arena", nombre: "Arena", muestra: "#dccdb4" },
  { id: "marmol", nombre: "Mármol", muestra: "#b4b6b7" },
] as const;

export type TonoNube = (typeof tonosNube)[number]["id"];

export const imagenesNube: Record<TonoNube, { estandar: StaticImageData; modulo: StaticImageData }> = {
  arena: { estandar: nubeArena, modulo: nubeArenaModulo },
  marmol: { estandar: nubeMarmol, modulo: nubeMarmolModulo },
};

const pesos = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

export const textoPrecio = (sala: Sala) =>
  sala.precioDesde ? `Desde ${pesos.format(sala.precioDesde)}` : "Precio por cotización";
