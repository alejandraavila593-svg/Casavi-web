import type { Metadata } from "next";
import { CotizarForm } from "@/components/cotizar-form";
import { CotizarLink } from "@/components/cotizar-link";
import { Horario } from "@/components/horario";
import { mensajeDireccion, site, ubicacion } from "@/config/site";
import { comedores } from "@/data/comedores";
import { salas } from "@/data/salas";

export const metadata: Metadata = {
  title: "Showroom y contacto",
  description:
    "Visita el showroom de Casavi Muebles de lunes a viernes de 9:00 a 17:00, o en fin de semana con cita.",
  alternates: { canonical: "/contacto" },
};

const enlace = "font-semibold underline underline-offset-4";

export default function ContactoPage() {
  return (
    <div className="wrap grid gap-14 py-12 sm:py-20 lg:grid-cols-2 lg:gap-20">
      <div>
        <h1 className="text-4xl sm:text-5xl">Visita el showroom</h1>
        <p className="mt-5 max-w-md text-lg text-ink-soft">
          Entre semana te recibimos sin cita. En fin de semana, avísanos antes para esperarte.
        </p>
        <Horario className="mt-10" />
        {!ubicacion && site.whatsapp && (
          <CotizarLink
            mensaje={mensajeDireccion}
            texto="Pide la dirección por WhatsApp"
            className="mt-8 border border-ink hover:bg-ink hover:text-paper"
          />
        )}
        {ubicacion && (
          <p className="mt-8 text-lg">
            {ubicacion}
            <br />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ubicacion)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={enlace}
            >
              Ver en Google Maps
            </a>
          </p>
        )}
        {site.instagram && (
          <p className="mt-6 text-lg">
            <a
              href={`https://www.instagram.com/${site.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className={enlace}
            >
              @{site.instagram} en Instagram
            </a>
          </p>
        )}
      </div>
      <section data-aparece="seccion">
        <h2 className="mb-6 text-3xl">Pide tu cotización</h2>
        {site.whatsapp ? (
          <CotizarForm
            productos={[
              ...salas.map(({ nombre }) => `Sala ${nombre}`),
              ...comedores.map(({ nombre }) => `Comedor ${nombre}`),
            ]}
          />
        ) : (
          <p className="max-w-md text-lg text-ink-soft">
            Muy pronto podrás cotizar desde aquí por WhatsApp.
          </p>
        )}
      </section>
    </div>
  );
}
