import { presupuestos, textoOpcion } from "@/asesor/preguntas";
import type { Motor, ProductoAsesor, Respuestas } from "@/asesor/tipos";
import { textoPrecio } from "@/data/precio";

const MAXIMO = 3;

/* Cuánto pesa cada coincidencia. */
const PUNTOS = { estilo: 3, enRango: 3, bajoPresupuesto: 2, casiEnPresupuesto: 1, color: 0.5 };
/** Diferencia en pesos a partir de la cual un precio arriba del presupuesto ya no suma. */
const TOLERANCIA = 10000;

function evaluar(producto: ProductoAsesor, respuestas: Respuestas) {
  const { min, max } = presupuestos.find(({ valor }) => valor === respuestas.presupuesto)!;
  const conEstilo = producto.estilos.includes(respuestas.estilo);
  const excede = Math.max(0, producto.precio - max);
  const color = producto.sugerencias[respuestas.color];

  let puntos = conEstilo ? PUNTOS.estilo : 0;
  if (excede) puntos += PUNTOS.casiEnPresupuesto * Math.max(0, 1 - excede / TOLERANCIA);
  else puntos += producto.precio >= min ? PUNTOS.enRango : PUNTOS.bajoPresupuesto;
  if (color.exacto) puntos += PUNTOS.color;

  const pedido = textoOpcion("color", respuestas.color);
  const razones = [
    conEstilo && `Va con tu estilo ${textoOpcion("estilo", respuestas.estilo).toLowerCase()}`,
    excede
      ? `${textoPrecio({ precio: excede })} arriba de tu presupuesto`
      : "Dentro de tu presupuesto",
    color.exacto ? `Disponible en ${pedido}` : `En ${color.nombre}, el tono más cercano a ${pedido}`,
  ].filter((razon) => razon !== false);

  return { id: producto.id, razones, puntos, excede, exacto: conEstilo && !excede };
}

/** Recomienda por puntos: primero el espacio y luego estilo, presupuesto y color. */
export const recomendarConReglas: Motor = (respuestas, productos) => {
  const delEspacio = productos.filter(({ espacio }) => espacio === respuestas.espacio);
  const hayDelEspacio = delEspacio.length > 0;
  const candidatos = hayDelEspacio ? delEspacio : productos.filter(({ espacio }) => espacio === "sala");

  const evaluados = candidatos
    .map((producto) => evaluar(producto, respuestas))
    .sort((a, b) => b.puntos - a.puntos || a.excede - b.excede)
    .slice(0, MAXIMO);

  const espacio = textoOpcion("espacio", respuestas.espacio).toLowerCase();
  let mensaje = "Empezamos por lo que mejor coincide con tus respuestas.";
  if (!hayDelEspacio) {
    mensaje = `Todavía no tenemos muebles de ${espacio} en la página. Estas salas son lo más parecido a lo que buscas.`;
  } else if (!evaluados.some(({ exacto }) => exacto)) {
    mensaje = "No hay una coincidencia exacta, pero esto es lo más parecido a lo que buscas.";
  }

  return { mensaje, recomendaciones: evaluados.map(({ id, razones }) => ({ id, razones })) };
};
