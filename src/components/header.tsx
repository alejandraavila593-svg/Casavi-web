import Link from "next/link";

export function Header() {
  return (
    <header className="bg-paper">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-display text-xl font-semibold tracking-tight">
          casavi
        </Link>
        <nav aria-label="Principal" className="flex gap-1 text-[0.95rem] font-medium sm:gap-3">
          <Link href="/salas" className="flex min-h-11 items-center px-3 underline-offset-4 hover:underline">
            Salas
          </Link>
          <Link href="/contacto" className="flex min-h-11 items-center px-3 underline-offset-4 hover:underline">
            Showroom
          </Link>
        </nav>
      </div>
    </header>
  );
}
