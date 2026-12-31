import type { StaticImageData } from "next/image";
import nubeAlabaster from "@/assets/colores/nube-alabaster.jpg";
import nubeBeige from "@/assets/colores/nube-beige.jpg";
import nubeBlanco from "@/assets/colores/nube-blanco.jpg";
import nubeCocoa from "@/assets/colores/nube-cocoa.jpg";
import nubeEsmeralda from "@/assets/colores/nube-esmeralda.jpg";
import nubeMarino from "@/assets/colores/nube-marino.jpg";
import nubeNavyBlue from "@/assets/colores/nube-navy-blue.jpg";
import nubeNegro from "@/assets/colores/nube-negro.jpg";
import nubeSnow from "@/assets/colores/nube-snow.jpg";
import tokioAlabaster from "@/assets/colores/tokio-alabaster.jpg";
import tokioBeige from "@/assets/colores/tokio-beige.jpg";
import tokioBlanco from "@/assets/colores/tokio-blanco.jpg";
import tokioCocoa from "@/assets/colores/tokio-cocoa.jpg";
import tokioEsmeralda from "@/assets/colores/tokio-esmeralda.jpg";
import tokioMarino from "@/assets/colores/tokio-marino.jpg";
import tokioNavyBlue from "@/assets/colores/tokio-navy-blue.jpg";
import tokioNegro from "@/assets/colores/tokio-negro.jpg";
import tokioSnow from "@/assets/colores/tokio-snow.jpg";
import cieloAlabaster from "@/assets/colores/cielo-alabaster.jpg";
import cieloBeige from "@/assets/colores/cielo-beige.jpg";
import cieloBlanco from "@/assets/colores/cielo-blanco.jpg";
import cieloCocoa from "@/assets/colores/cielo-cocoa.jpg";
import cieloEsmeralda from "@/assets/colores/cielo-esmeralda.jpg";
import cieloMarino from "@/assets/colores/cielo-marino.jpg";
import cieloNavyBlue from "@/assets/colores/cielo-navy-blue.jpg";
import cieloNegro from "@/assets/colores/cielo-negro.jpg";
import cieloSnow from "@/assets/colores/cielo-snow.jpg";
import cuboAlabaster from "@/assets/colores/cubo-alabaster.jpg";
import cuboBeige from "@/assets/colores/cubo-beige.jpg";
import cuboBlanco from "@/assets/colores/cubo-blanco.jpg";
import cuboCocoa from "@/assets/colores/cubo-cocoa.jpg";
import cuboEsmeralda from "@/assets/colores/cubo-esmeralda.jpg";
import cuboMarino from "@/assets/colores/cubo-marino.jpg";
import cuboNavyBlue from "@/assets/colores/cubo-navy-blue.jpg";
import cuboNegro from "@/assets/colores/cubo-negro.jpg";
import cuboSnow from "@/assets/colores/cubo-snow.jpg";

/** Telas más pedidas del catálogo. El tono se midió en las muestras del proveedor. */
export const telas = [
  { id: "blanco", nombre: "Blanco", muestra: "#c9c7c2" },
  { id: "snow", nombre: "Snow", muestra: "#a19b95" },
  { id: "beige", nombre: "Beige", muestra: "#bab1a2" },
  { id: "alabaster", nombre: "Alabaster", muestra: "#8f8679" },
  { id: "cocoa", nombre: "Cocoa", muestra: "#716859" },
  { id: "esmeralda", nombre: "Esmeralda", muestra: "#51655f" },
  { id: "marino", nombre: "Marino", muestra: "#2e3f43" },
  { id: "navy-blue", nombre: "Navy Blue", muestra: "#405284" },
  { id: "negro", nombre: "Negro", muestra: "#222124" },
] as const;

type Tela = (typeof telas)[number]["id"];

/** Fotos con el color de tela simulado, por sala. */
export const simulaciones: Record<string, Record<Tela, StaticImageData>> = {
  nube: {
    blanco: nubeBlanco,
    snow: nubeSnow,
    beige: nubeBeige,
    alabaster: nubeAlabaster,
    cocoa: nubeCocoa,
    esmeralda: nubeEsmeralda,
    marino: nubeMarino,
    "navy-blue": nubeNavyBlue,
    negro: nubeNegro,
  },
  tokio: {
    blanco: tokioBlanco,
    snow: tokioSnow,
    beige: tokioBeige,
    alabaster: tokioAlabaster,
    cocoa: tokioCocoa,
    esmeralda: tokioEsmeralda,
    marino: tokioMarino,
    "navy-blue": tokioNavyBlue,
    negro: tokioNegro,
  },
  cielo: {
    blanco: cieloBlanco,
    snow: cieloSnow,
    beige: cieloBeige,
    alabaster: cieloAlabaster,
    cocoa: cieloCocoa,
    esmeralda: cieloEsmeralda,
    marino: cieloMarino,
    "navy-blue": cieloNavyBlue,
    negro: cieloNegro,
  },
  cubo: {
    blanco: cuboBlanco,
    snow: cuboSnow,
    beige: cuboBeige,
    alabaster: cuboAlabaster,
    cocoa: cuboCocoa,
    esmeralda: cuboEsmeralda,
    marino: cuboMarino,
    "navy-blue": cuboNavyBlue,
    negro: cuboNegro,
  },
};
