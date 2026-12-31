import { mensajeCatalogo, whatsappUrl } from "@/config/site";

export function CatalogoNota() {
  const catalogo = whatsappUrl(mensajeCatalogo);
  return (
    <p className="mt-4 max-w-sm text-ink-soft">
      Hay más colores en el{" "}
      {catalogo ? (
        <a
          href={catalogo}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-ink underline underline-offset-4"
        >
          catálogo que te mandamos por WhatsApp
        </a>
      ) : (
        "catálogo"
      )}
      .
    </p>
  );
}
