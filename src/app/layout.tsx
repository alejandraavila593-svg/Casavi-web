import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Jost } from "next/font/google";
import { Animaciones } from "@/components/animaciones";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { site } from "@/config/site";
import "./globals.css";

const body = Instrument_Sans({ variable: "--font-body", subsets: ["latin"] });
const display = Jost({ variable: "--font-jost", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Casavi Muebles | Espacios que inspiran",
    template: "%s | Casavi Muebles",
  },
  description: site.description,
  applicationName: site.legalName,
  openGraph: { type: "website", locale: "es_MX", siteName: site.legalName },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f6f2ed" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-MX" className={`${body.variable} ${display.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        <a
          href="#contenido"
          className="sr-only z-10 bg-ink px-4 py-3 text-white focus:not-sr-only focus:absolute"
        >
          Saltar al contenido
        </a>
        <Header />
        <main id="contenido" className="flex-1">
          {children}
        </main>
        <Footer />
        <Animaciones />
      </body>
    </html>
  );
}
