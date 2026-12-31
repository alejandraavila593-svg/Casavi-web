import Link from "next/link";
import { Marca } from "@/components/marca";

const enlaces = [
  { href: "/salas", texto: "Salas" },
  { href: "/comedores", texto: "Comedores" },
  { href: "/asesor", texto: "Asesor", soloAncho: true },
  { href: "/contacto", texto: "Showroom" },
];

export function Header() {
  return (
    <header className="bg-paper">
      <div className="wrap flex h-18 items-center justify-between gap-2">
        <Link href="/" className="flex min-h-11 items-center">
          <Marca className="text-xl sm:text-2xl" />
        </Link>
        <nav aria-label="Principal" className="flex text-sm font-medium max-[379px]:text-xs sm:gap-3 sm:text-[0.95rem]">
          {enlaces.map(({ href, texto, soloAncho }) => (
            <Link
              key={href}
              href={href}
              className={`min-h-11 items-center px-2 max-[379px]:px-1 subrayado underline-offset-4 sm:px-3 ${soloAncho ? "hidden sm:flex" : "flex"}`}
            >
              {texto}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
