"use client";

import { useState } from "react";
import { CotizarLink } from "@/components/cotizar-link";
import { plazos } from "@/config/comisiones";
import { calcularPago } from "@/data/precio";

/** Total y mensualidad según el plazo. Los porcentajes se editan en src/config/comisiones.ts. */
export function CalculadoraPagos({
  producto,
  precio,
}: {
  /** Con artículo: "la sala Nube". */
  producto: string;
  precio: number;
}) {
  const [elegido, setElegido] = useState(0);
  const { texto, meses, comision } = plazos[elegido];
  const pago = comision === null ? null : calcularPago(precio, comision, meses);

  return (
    <section aria-labelledby="pagos" className="wrap pb-14 sm:pb-20">
      <div data-aparece="seccion" className="grid gap-8 border-t border-ink/20 pt-10 sm:pt-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="pagos" className="text-3xl sm:text-4xl">
            Contado o a meses
          </h2>
          <fieldset className="mt-6">
            <legend className="mb-3 text-ink-soft">Elige el plazo</legend>
            <div className="flex flex-wrap gap-2">
              {plazos.map((plazo, i) => (
                <label
                  key={plazo.texto}
                  className="flex min-h-11 cursor-pointer items-center border border-ink/30 px-4 transition-colors duration-250 hover:border-ink has-checked:border-ink has-checked:bg-ink has-checked:text-paper has-focus-visible:outline-3 has-focus-visible:outline-offset-2"
                >
                  <input
                    type="radio"
                    name="plazo"
                    value={plazo.texto}
                    checked={i === elegido}
                    onChange={() => setElegido(i)}
                    className="sr-only"
                  />
                  {plazo.texto}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
        <div aria-live="polite" className="lg:min-h-36">
          <div key={elegido} className="animate-cambio">
            {pago ? (
              <>
                <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-ink-soft">
                      {meses > 1 ? `Precio a ${texto}` : "Precio de contado"}
                    </dt>
                    <dd className="mt-1 font-display text-3xl tabular-nums sm:text-4xl">{pago.total}</dd>
                  </div>
                  <div>
                    <dt className="text-ink-soft">{meses > 1 ? "Pago mensual" : "Forma de pago"}</dt>
                    <dd className="mt-1 font-display text-3xl tabular-nums sm:text-4xl">
                      {meses > 1 ? pago.mensual : "Un solo pago"}
                    </dd>
                  </div>
                </dl>
                <p className="mt-6 text-sm text-ink-soft">
                  {meses > 1 && "Incluye el costo de pagar a meses con Mercado Pago. "}
                  Cálculo estimado; confirma el total al cotizar.
                </p>
              </>
            ) : (
              <>
                <p className="max-w-md text-lg">
                  Escríbenos y te confirmamos el total y el pago mensual a {texto}.
                </p>
                <CotizarLink
                  mensaje={`Hola, quiero saber cuánto pago por ${producto} a ${texto} con tarjeta.`}
                  texto={`Preguntar por ${texto}`}
                  className="mt-6 border border-ink hover:bg-ink hover:text-paper"
                />
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
