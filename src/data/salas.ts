import type { StaticImageData } from "next/image";
import type { Estilo } from "@/asesor/tipos";
import cieloArena from "@/assets/cielo-arena.jpg";
import cuboAzul from "@/assets/cubo-azul.jpg";
import nubeArena from "@/assets/nube-arena.jpg";
import nubeVerde from "@/assets/nube-verde.jpg";
import tokioVerde from "@/assets/tokio-verde.jpg";
import { simulaciones, telas } from "@/data/telas";

export type Foto = {
  color: string;
  /** Color de la muestra en el selector. */
  muestra: string;
  src: StaticImageData;
  alt: string;
  /** El color se aplicó digitalmente sobre la foto original. */
  simulada?: boolean;
};

export type Sala = {
  slug: string;
  nombre: string;
  resumen: string;
  descripcion: string;
  configuracion: string;
  /** Los usa el Asesor de Decoración para recomendar. */
  estilos: Estilo[];
  /** Precio público en pesos. */
  precio: number;
  /** En centímetros. Sin este dato, la página ofrece pedir las medidas por WhatsApp. */
  medidas?: { largo: number; fondo: number; alto: number };
  /** Fotos reales; la primera es la principal. */
  fotos: [Foto, ...Foto[]];
};

export const salas: Sala[] = [
  {
    slug: "nube",
    nombre: "Nube",
    resumen: "Cojines profundos y un chaise para subir los pies.",
    descripcion:
      "Asientos muy acolchados, respaldos sueltos y un chaise a juego. Es la sala para las tardes en las que nadie se quiere levantar.",
    configuracion: "En L, con chaise",
    estilos: ["contemporaneo", "nordico"],
    precio: 13500,
    fotos: [
      {
        color: "Arena",
        muestra: "#b9a99a",
        src: nubeArena,
        alt: "Sala Nube color arena con chaise y mesa de centro de madera",
      },
      {
        color: "Verde",
        muestra: "#3c4a38",
        src: nubeVerde,
        alt: "Sala Nube verde con chaise y una manta, en la sala de una casa",
      },
    ],
  },
  {
    slug: "tokio",
    nombre: "Tokio",
    resumen: "En herradura y capitonada, para que todos queden de frente.",
    descripcion:
      "Una herradura de módulos capitonados que rodea el espacio y junta a todos en la misma conversación.",
    configuracion: "Herradura",
    estilos: ["moderno", "elegante"],
    precio: 14000,
    fotos: [
      {
        color: "Verde",
        muestra: "#26382a",
        src: tokioVerde,
        alt: "Sala Tokio verde en herradura, vista de frente",
      },
    ],
  },
  {
    slug: "cielo",
    nombre: "Cielo",
    resumen: "La más larga: líneas rectas y espacio para todos.",
    descripcion:
      "Tres lugares amplios de líneas rectas, con vivos que marcan cada módulo y un taburete grande que completa el conjunto.",
    configuracion: "Tres lugares con taburete",
    estilos: ["minimalista", "nordico", "contemporaneo"],
    precio: 12999,
    fotos: [
      {
        color: "Arena",
        muestra: "#bfa78d",
        src: cieloArena,
        alt: "Sala Cielo color arena con taburete, sobre un tapete de fibra natural",
      },
    ],
  },
  {
    slug: "cubo",
    nombre: "Cubo",
    resumen: "Compacta por fuera, amplia al sentarte.",
    descripcion:
      "Dos asientos profundos, brazos rectos, cojines sueltos y un taburete amplio que puedes acercar cuando quieras recostarte.",
    configuracion: "Dos lugares con taburete",
    estilos: ["moderno", "minimalista"],
    precio: 11000,
    fotos: [
      {
        color: "Azul",
        muestra: "#3d3f4b",
        src: cuboAzul,
        alt: "Sala Cubo azul oscuro con cinco cojines y taburete",
      },
    ],
  },
];

export const getSala = (slug: string) => salas.find((sala) => sala.slug === slug);

/** Fotos reales seguidas de la misma sala en las telas más pedidas. */
export function fotosPorColor(sala: Sala): Foto[] {
  const simuladas = telas.flatMap(({ id, nombre, muestra }) => {
    const src = simulaciones[sala.slug]?.[id];
    if (!src) return [];
    const alt = `Sala ${sala.nombre} con el color ${nombre} simulado`;
    return [{ color: nombre, muestra, src, alt, simulada: true }];
  });
  return [...sala.fotos, ...simuladas];
}
