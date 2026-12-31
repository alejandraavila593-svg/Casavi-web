import Link from "next/link";
import { whatsappUrl } from "@/config/site";

/** Abre WhatsApp con el mensaje listo; sin número configurado, lleva a la página de contacto. */
export function CotizarLink({
  mensaje,
  texto = "Cotizar por WhatsApp",
  className = "",
}: {
  mensaje: string;
  texto?: string;
  className?: string;
}) {
  const href = whatsappUrl(mensaje);
  if (!href) {
    return (
      <Link href="/contacto" className={`btn ${className}`}>
        Visitar el showroom
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`btn ${className}`}>
      {texto}
    </a>
  );
}
