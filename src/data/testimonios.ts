import type { StaticImageData } from "next/image";

/*
  TESTIMONIOS: solo opiniones reales y con permiso del cliente.

  1. Guarda la foto (cuadrada) en src/assets/testimonios/
  2. Impórtala aquí arriba:  import ana from "@/assets/testimonios/ana.jpg";
  3. Agrega el testimonio a la lista:
     { nombre: "", ciudad: "", estrellas: 5, comentario: "", foto: ana },

  Con la lista vacía, la sección no aparece en la página.
  Sin foto, se muestra la inicial del nombre.
*/

export type Testimonio = {
  nombre: string;
  ciudad: string;
  estrellas: 1 | 2 | 3 | 4 | 5;
  comentario: string;
  foto?: StaticImageData;
};

export const testimonios: Testimonio[] = [];
