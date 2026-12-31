import { colores } from "@/asesor/preguntas";
import type { ColorPreferido, ColorSugerido, ProductoAsesor } from "@/asesor/tipos";
import { comedores } from "@/data/comedores";
import { fotosPorColor, salas } from "@/data/salas";
import { telas } from "@/data/telas";

function sugerir(disponibles: Omit<ColorSugerido, "exacto">[]) {
  const pares = colores.map(({ valor, texto, catalogo }) => {
    const sugerido =
      catalogo.map((nombre) => disponibles.find((d) => d.nombre === nombre)).find(Boolean) ??
      disponibles[0];
    return [valor, { ...sugerido, exacto: sugerido.nombre === texto }];
  });
  return Object.fromEntries(pares) as Record<ColorPreferido, ColorSugerido>;
}

const deSalas = salas.map((sala): ProductoAsesor => {
  const fotos = fotosPorColor(sala);
  return {
    id: `/salas/${sala.slug}`,
    nombre: `Sala ${sala.nombre}`,
    conArticulo: `la sala ${sala.nombre}`,
    espacio: "sala",
    estilos: sala.estilos,
    precio: sala.precio,
    colores: fotos.map(({ color, muestra }) => ({ nombre: color, muestra })),
    sugerencias: sugerir(
      fotos.map(({ color, src, alt, simulada }) => ({
        nombre: color,
        foto: src,
        alt,
        nota: simulada ? "Color simulado" : undefined,
      })),
    ),
  };
});

const deComedores = comedores.map((comedor): ProductoAsesor => {
  const [{ src, alt }] = comedor.fotos;
  return {
    id: `/comedores/${comedor.slug}`,
    nombre: `Comedor ${comedor.nombre}`,
    conArticulo: `el comedor ${comedor.nombre}`,
    espacio: "comedor",
    estilos: comedor.estilos,
    precio: comedor.precio,
    colores: telas.map(({ nombre, muestra }) => ({ nombre, muestra })),
    sugerencias: sugerir(
      telas.map(({ nombre }) => ({ nombre, foto: src, alt, nota: "El tapiz de la foto es un ejemplo" })),
    ),
  };
});

/** Catálogo del asesor. Para sumar recámaras, agrega aquí su lista con espacio "recamara". */
export const productosAsesor: ProductoAsesor[] = [...deSalas, ...deComedores];
