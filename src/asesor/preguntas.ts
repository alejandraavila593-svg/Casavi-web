import type { ColorPreferido, Espacio, Estilo, Presupuesto, Respuestas } from "@/asesor/tipos";

type Opcion<T> = { valor: T; texto: string; muestra?: string };

export const espacios: Opcion<Espacio>[] = [
  { valor: "sala", texto: "Sala" },
  { valor: "comedor", texto: "Comedor" },
  { valor: "recamara", texto: "Recámara" },
];

export const estilos: Opcion<Estilo>[] = [
  { valor: "minimalista", texto: "Minimalista" },
  { valor: "moderno", texto: "Moderno" },
  { valor: "contemporaneo", texto: "Contemporáneo" },
  { valor: "nordico", texto: "Nórdico" },
  { valor: "elegante", texto: "Elegante" },
];

/** "catalogo": colores de la página que se sugieren para cada preferencia, en orden. */
export const colores: (Opcion<ColorPreferido> & { catalogo: string[] })[] = [
  { valor: "arena", texto: "Arena", muestra: "#bfa78d", catalogo: ["Arena", "Beige"] },
  { valor: "hueso", texto: "Hueso", muestra: "#e6dfd1", catalogo: ["Blanco"] },
  { valor: "gris", texto: "Gris", muestra: "#a19b95", catalogo: ["Snow"] },
  { valor: "negro", texto: "Negro", muestra: "#222124", catalogo: ["Negro"] },
  { valor: "verde-olivo", texto: "Verde Olivo", muestra: "#5b6142", catalogo: ["Verde", "Esmeralda"] },
];

export const presupuestos: (Opcion<Presupuesto> & { min: number; max: number })[] = [
  { valor: "hasta-10", texto: "Menos de $10,000", min: 0, max: 10000 },
  { valor: "10-15", texto: "$10,000 a $15,000", min: 10000, max: 15000 },
  { valor: "15-20", texto: "$15,000 a $20,000", min: 15000, max: 20000 },
  { valor: "desde-20", texto: "Más de $20,000", min: 20000, max: Infinity },
];

export const preguntas: {
  clave: keyof Respuestas;
  titulo: string;
  opciones: Opcion<Respuestas[keyof Respuestas]>[];
}[] = [
  { clave: "espacio", titulo: "¿Qué espacio quieres amueblar?", opciones: espacios },
  { clave: "estilo", titulo: "¿Cuál es tu estilo favorito?", opciones: estilos },
  { clave: "color", titulo: "¿Qué color prefieres?", opciones: colores },
  { clave: "presupuesto", titulo: "¿Cuál es tu presupuesto?", opciones: presupuestos },
];

export const textoOpcion = (clave: keyof Respuestas, valor: string) =>
  preguntas.find((p) => p.clave === clave)?.opciones.find((o) => o.valor === valor)?.texto ?? "";
