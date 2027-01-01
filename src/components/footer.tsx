import Link from "next/link";
import { Marca } from "@/components/marca";
import { site, ubicacion, whatsappUrl } from "@/config/site";
import { comedores } from "@/data/comedores";
import { salas } from "@/data/salas";

const link = "inline-flex min-h-11 items-center subrayado underline-offset-4";

export function Footer() {
  const whatsapp = whatsappUrl("Hola, me interesan los muebles de Casavi.");
  return (
    <footer className="bg-ink text-paper">
      <div data-aparece="seccion" className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:grid-cols-3 md:grid-cols-[2fr_1fr_1fr_1fr]">
        <div className="col-span-2 sm:col-span-3 md:col-span-1">
          <Marca className="text-4xl" />
          <p className="mt-4 text-lg">Espacios que inspiran</p>
          {ubicacion && <p className="mt-4 max-w-xs text-paper/75">{ubicacion}</p>}
          <p className="mt-4 max-w-sm text-sm text-paper/75">
            El color puede variar según la tela y tu pantalla. Confirma medidas y colores al cotizar.
          </p>
        </div>
        <nav aria-label="Salas">
          <ul>
            {salas.map((sala) => (
              <li key={sala.slug}>
                <Link href={`/salas/${sala.slug}`} className={link}>
                  Sala {sala.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Comedores">
          <ul>
            {comedores.map((comedor) => (
              <li key={comedor.slug}>
                <Link href={`/comedores/${comedor.slug}`} className={link}>
                  Comedor {comedor.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul>
          <li>
            <Link href="/asesor" className={link}>
              Asesor de Decoración
            </Link>
          </li>
          <li>
            <Link href="/contacto" className={link}>
              Horario y contacto
            </Link>
          </li>
          {whatsapp && (
            <li>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={link}>
                WhatsApp
              </a>
            </li>
          )}
          {site.instagram && (
            <li>
              <a
                href={`https://www.instagram.com/${site.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                Instagram
              </a>
            </li>
          )}
        </ul>
      </div>
    </footer>
  );
}
