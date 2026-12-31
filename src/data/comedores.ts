import type { StaticImageData } from "next/image";
import type { Estilo } from "@/asesor/tipos";
import ovalado from "@/assets/comedor-ovalado.jpg";
import ovaladoVentana from "@/assets/comedor-ovalado-ventana.jpg";
import redondo from "@/assets/comedor-redondo.jpg";
import redondoSilla from "@/assets/comedor-redondo-silla.jpg";

type FotoComedor = { src: StaticImageData; alt: string };

export type Comedor = {
  slug: string;
  nombre: string;
  resumen: string;
  descripcion: string;
  forma: string;
  sillas: number;
  /** Los usa el Asesor de Decoración para recomendar. */
  estilos: Estilo[];
  /** Precio público en pesos, con sillas. */
  precio: number;
  /** Medida estándar de la mesa en centímetros. Sin este dato, se pide por WhatsApp. */
  medidas?: { largo: number; ancho: number } | { diametro: number };
  /** Foto principal y foto de detalle, verticales 4:5. */
  fotos: [FotoComedor, FotoComedor];
};

export const material = "Pino sólido con enchapado natural";
export const enchapados = ["Parota", "Rosa morada", "Encino"];

export const comedores: Comedor[] = [
  {
    slug: "ovalado",
    nombre: "Ovalado",
    resumen: "Mesa ovalada con dos bases y seis sillas tapizadas.",
    descripcion:
      "Una mesa de orillas redondeadas, sin esquinas, sobre dos bases acanaladas. Las seis sillas tienen brazos curvos de madera, con asiento y respaldo tapizados.",
    forma: "Ovalada",
    sillas: 6,
    estilos: ["nordico", "contemporaneo", "minimalista"],
    precio: 19800,
    medidas: { largo: 180, ancho: 90 },
    fotos: [
      {
        src: ovalado,
        alt: "Comedor ovalado de madera con sillas de tapiz claro y una orquídea al centro",
      },
      { src: ovaladoVentana, alt: "Comedor ovalado de madera junto a una ventana con cortinas" },
    ],
  },
  {
    slug: "redondo",
    nombre: "Redondo",
    resumen: "Mesa redonda y seis sillas, para que todos queden cerca.",
    descripcion:
      "Una mesa redonda sobre una sola base al centro, para que nadie quede en la cabecera. Las seis sillas tienen brazos curvos de madera, con asiento y respaldo tapizados.",
    forma: "Redonda",
    sillas: 6,
    estilos: ["elegante", "moderno", "contemporaneo"],
    precio: 22000,
    fotos: [
      { src: redondo, alt: "Comedor redondo de madera oscura con seis sillas de tapiz beige" },
      { src: redondoSilla, alt: "Silla del comedor redondo, con brazos curvos de madera y tapiz beige" },
    ],
  },
];

export const getComedor = (slug: string) => comedores.find((comedor) => comedor.slug === slug);
