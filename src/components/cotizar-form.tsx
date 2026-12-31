"use client";

import type { SubmitEvent } from "react";
import { whatsappUrl } from "@/config/site";
import { salas } from "@/data/salas";

const campo = "mt-2 block min-h-12 w-full rounded-xl border-2 border-ink/25 bg-white px-4 py-2.5 text-base focus:border-ink";

export function CotizarForm() {
  function enviar(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const datos = new FormData(event.currentTarget);
    const texto = (nombre: string) => String(datos.get(nombre) ?? "").trim();
    const mensaje = [
      `Hola, soy ${texto("nombre")}. Quiero cotizar: ${texto("sala")}.`,
      texto("entrega") && `Entrega en: ${texto("entrega")}.`,
      texto("comentario"),
    ]
      .filter(Boolean)
      .join("\n");
    const url = whatsappUrl(mensaje);
    if (url) window.location.assign(url);
  }

  return (
    <form onSubmit={enviar} className="grid gap-5">
      <label className="font-medium">
        Tu nombre
        <input name="nombre" required maxLength={80} autoComplete="name" className={campo} />
      </label>
      <div>
        <label htmlFor="sala" className="font-medium">
          Sala
        </label>
        <select id="sala" name="sala" className={campo}>
          {salas.map((sala) => (
            <option key={sala.slug}>Sala {sala.nombre}</option>
          ))}
          <option>Todavía no sé cuál</option>
        </select>
      </div>
      <label className="font-medium">
        Ciudad o colonia de entrega (opcional)
        <input name="entrega" maxLength={120} autoComplete="address-level2" className={campo} />
      </label>
      <label className="font-medium">
        Tono, medidas o dudas (opcional)
        <textarea name="comentario" rows={3} maxLength={600} className={campo} />
      </label>
      <button type="submit" className="btn cursor-pointer bg-ink text-white hover:bg-brick sm:justify-self-start">
        Continuar en WhatsApp
      </button>
      <p className="text-sm text-ink-soft">
        Este sitio no guarda tus datos: solo escribe el mensaje, y tú decides si lo envías.
      </p>
    </form>
  );
}
