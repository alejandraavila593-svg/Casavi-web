import Link from "next/link";
import { site, ubicacion, whatsappUrl } from "@/config/site";
import { salas } from "@/data/salas";

const link = "inline-flex min-h-11 items-center underline-offset-4 hover:underline";

export function Footer() {
  const whatsapp = whatsappUrl("Hola, me interesa una sala de Casavi.");
  return (
    <footer className="bg-ink text-white">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[2fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl font-semibold tracking-tight">casavi</p>
          {ubicacion && <p className="mt-4 max-w-xs text-white/75">{ubicacion}</p>}
          <p className="mt-4 max-w-sm text-sm text-white/75">
            Imágenes ilustrativas. Confirma medidas, tonos y precio al cotizar.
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
        <ul>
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
