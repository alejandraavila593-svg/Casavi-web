import type { StaticImageData } from "next/image";

export type Espacio = "sala" | "comedor" | "recamara";
export type Estilo = "minimalista" | "moderno" | "contemporaneo" | "nordico" | "elegante";
export type ColorPreferido = "arena" | "hueso" | "gris" | "negro" | "verde-olivo";
export type Presupuesto = "hasta-10" | "10-15" | "15-20" | "desde-20";

export type Respuestas = {
  espacio: Espacio;
  estilo: Estilo;
  color: ColorPreferido;
  presupuesto: Presupuesto;
};

export type ColorSugerido = {
  /** Nombre en el catálogo. */
  nombre: string;
  /** true si se llama igual que el color que pidió el cliente. */
  exacto: boolean;
  foto: StaticImageData;
  alt: string;
  nota?: string;
};

/** Producto tal como lo usan el asesor y sus tarjetas. */
export type ProductoAsesor = {
  /** Es también su dirección, por ejemplo "/salas/nube". */
  id: string;
  /** "Sala Nube" */
  nombre: string;
  /** "la sala Nube" */
  conArticulo: string;
  espacio: Espacio;
  estilos: Estilo[];
  precio: number;
  colores: { nombre: string; muestra: string }[];
  /** Foto y color de catálogo para cada color que puede pedir el cliente. */
  sugerencias: Record<ColorPreferido, ColorSugerido>;
};

/** Lo único que devuelve un motor. Precio, foto y enlaces salen siempre del catálogo. */
export type Resultado = {
  /** Texto breve que acompaña a las recomendaciones. */
  mensaje: string;
  /** De la mejor coincidencia a la menor. */
  recomendaciones: { id: string; razones: string[] }[];
};

export type Motor = (
  respuestas: Respuestas,
  productos: ProductoAsesor[],
) => Resultado | Promise<Resultado>;
