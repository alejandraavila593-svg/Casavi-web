import { CotizarLink } from "@/components/cotizar-link";

/** Medidas del producto; mientras no estén capturadas, ofrece pedirlas por WhatsApp. */
export function Medidas({
  producto,
  medidas,
  nota,
  pendiente,
  consejos,
}: {
  /** Con artículo: "la sala Nube". */
  producto: string;
  /** En centímetros. */
  medidas?: Record<string, number>;
  nota?: string;
  /** Texto cuando todavía no hay medidas. */
  pendiente: string;
  consejos: string[];
}) {
  return (
    <section data-aparece="seccion" aria-labelledby="medidas" className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 id="medidas" className="text-3xl sm:text-4xl">
          Medidas
        </h2>
        {medidas ? (
          <>
            <dl className="mt-8 grid grid-cols-3 gap-4">
              {Object.entries(medidas).map(([lado, cm]) => (
                <div key={lado}>
                  <dt className="text-ink-soft capitalize">{lado === "diametro" ? "diámetro" : lado}</dt>
                  <dd className="mt-1 font-display text-2xl sm:text-4xl">{cm} cm</dd>
                </div>
              ))}
            </dl>
            {nota && <p className="mt-6 max-w-md text-ink-soft">{nota}</p>}
          </>
        ) : (
          <>
            <p className="mt-4 max-w-md text-lg text-ink-soft">{pendiente}</p>
            <CotizarLink
              mensaje={`Hola, ¿me compartes las medidas de ${producto}?`}
              texto="Pide las medidas por WhatsApp"
              className="mt-6 border border-ink hover:bg-ink hover:text-paper"
            />
          </>
        )}
      </div>
      <div>
        <h3 className="text-2xl">Antes de elegir, mide</h3>
        <ul className="mt-4 divide-y divide-ink/20 border-y border-ink/20">
          {consejos.map((consejo) => (
            <li key={consejo} className="py-4">
              {consejo}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
