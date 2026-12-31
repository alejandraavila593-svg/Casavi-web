import { recomendarConReglas } from "@/asesor/reglas";
import type { Motor } from "@/asesor/tipos";

/*
  MOTOR DEL ASESOR

  Para conectar una inteligencia artificial (API o n8n), cambia solo esta línea por otra
  función del tipo Motor. La interfaz ya espera la respuesta y muestra un aviso mientras llega.

    const motor: Motor = async (respuestas) => {
      const r = await fetch("/api/asesor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(respuestas),
        signal: AbortSignal.timeout(15000),
      });
      if (!r.ok) throw new Error(`Asesor: ${r.status}`);
      return r.json(); // { mensaje, recomendaciones: [{ id: "/salas/nube", razones: ["..."] }] }
    };

  La clave de la API o la dirección de n8n van en el servidor (src/app/api/asesor/route.ts),
  nunca aquí: este archivo llega al navegador del cliente.
*/
const motor: Motor = recomendarConReglas;

/** Si el motor falla o no recomienda nada del catálogo, responden las reglas. */
export const recomendar: Motor = async (respuestas, productos) => {
  try {
    const resultado = await motor(respuestas, productos);
    const recomendaciones = resultado.recomendaciones.filter(({ id }) =>
      productos.some((producto) => producto.id === id),
    );
    if (recomendaciones.length) return { ...resultado, recomendaciones };
  } catch (error) {
    console.warn("El asesor respondió con las reglas:", error);
  }
  return recomendarConReglas(respuestas, productos);
};
