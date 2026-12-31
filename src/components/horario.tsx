export function Horario({ className = "" }: { className?: string }) {
  return (
    <dl className={`grid gap-6 sm:grid-cols-2 ${className}`}>
      <div>
        <dt className="opacity-75">Lunes a viernes</dt>
        <dd className="mt-1 font-display text-2xl font-medium">9:00 a 17:00</dd>
      </div>
      <div>
        <dt className="opacity-75">Fines de semana</dt>
        <dd className="mt-1 font-display text-2xl font-medium">Con cita</dd>
      </div>
    </dl>
  );
}
