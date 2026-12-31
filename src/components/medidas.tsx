import { CotizarLink } from "@/components/cotizar-link";
import type { Sala } from "@/data/salas";

/** Medidas de la sala; mientras no estén capturadas, ofrece pedirlas por WhatsApp. */
export function Medidas({ sala }: { sala: Sala }) {
  const { medidas } = sala;
  return (
    <section aria-labelledby="medidas" className="wrap grid gap-10 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 id="medidas" className="text-3xl sm:text-4xl">
          Medidas
        </h2>
        {medidas ? (
          <dl className="mt-8 grid grid-cols-3 gap-4">
            {(["largo", "fondo", "alto"] as const).map((lado) => (
              <div key={lado}>
                <dt className="text-ink-soft capitalize">{lado}</dt>
                <dd className="mt-1 font-display text-2xl sm:text-4xl">{medidas[lado]} cm</dd>
              </div>
            ))}
          </dl>
        ) : (
          <>
            <p className="mt-4 max-w-md text-lg text-ink-soft">
              Escríbenos y te pasamos el largo, el fondo y el alto de la sala {sala.nombre}.
            </p>
            <CotizarLink
              mensaje={`Hola, ¿me compartes las medidas de la sala ${sala.nombre}?`}
              texto="Pide las medidas por WhatsApp"
              className="mt-6 border border-ink hover:bg-ink hover:text-paper"
            />
          </>
        )}
      </div>
      <div>
        <h3 className="text-2xl">Antes de elegir, mide</h3>
        <ul className="mt-4 divide-y divide-ink/20 border-y border-ink/20">
          <li className="py-4">El largo de la pared y el fondo que puedes ocupar.</li>
          <li className="py-4">El espacio libre para pasar alrededor de la sala.</li>
          <li className="py-4">Puertas, pasillos y escaleras por donde va a entrar.</li>
        </ul>
      </div>
    </section>
  );
}
