import Link from "next/link";
import { Marca } from "@/components/marca";

const enlaces = [
  { href: "/salas", texto: "Salas" },
  { href: "/comedores", texto: "Comedores" },
  { href: "/asesor", texto: "Asesor" },
  { href: "/contacto", texto: "Showroom" },
];

export function Header() {
  return (
    <header className="bg-paper">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-2 pt-2 pb-1 sm:h-18 sm:py-0">
        <Link href="/" className="flex min-h-11 items-center">
          <Marca className="text-2xl" />
        </Link>
        <nav aria-label="Principal" className="flex justify-between text-[0.95rem] font-medium max-sm:w-full sm:gap-3">
          {enlaces.map(({ href, texto }) => (
            <Link
              key={href}
              href={href}
              className="subrayado flex min-h-11 items-center underline-offset-4 sm:px-3"
            >
              {texto}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
