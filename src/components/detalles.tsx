/** Lista de características de un producto. */
export function Detalles({ datos }: { datos: { etiqueta: string; valor: string }[] }) {
  return (
    <dl className="divide-y divide-ink/20 border-y border-ink/20">
      {datos.map(({ etiqueta, valor }) => (
        <div key={etiqueta} className="flex flex-wrap justify-between gap-x-6 gap-y-1 py-4">
          <dt>{etiqueta}</dt>
          <dd className="font-semibold">{valor}</dd>
        </div>
      ))}
    </dl>
  );
}
