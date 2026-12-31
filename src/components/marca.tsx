/** Logotipo CASAVI: las A van sin travesaño, como en la imagen de la marca. */
export function Marca({ className = "" }: { className?: string }) {
  const a = <span className="inline-block -scale-y-100">V</span>;
  return (
    <span className={`font-display font-normal ${className}`}>
      <span className="sr-only">Casavi</span>
      <span aria-hidden className="inline-flex gap-[0.2em] leading-none">
        <span>C</span>
        {a}
        <span>S</span>
        {a}
        <span>V</span>
        <span>I</span>
      </span>
    </span>
  );
}
