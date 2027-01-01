/* ============================================================
   COSTO DE PAGAR A MESES CON MERCADO PAGO: edita solo estos números.

   - Escribe el porcentaje sin el signo %. Ejemplo: 5 es 5 %, 7.5 es 7.5 %.
   - Usa punto para los decimales y deja el punto y coma al final.
   - null = sin definir: la página pide confirmar ese plazo por WhatsApp.
   ============================================================ */

const CONTADO: Comision = 0;
const MESES_3: Comision = 4.69;
const MESES_6: Comision = 7.69;
const MESES_9: Comision = 11.19;
const MESES_12: Comision = 12.89;

/* ================== No edites de aquí en adelante ================== */

type Comision = number | null;

export const plazos: { texto: string; meses: number; comision: Comision }[] = [
  { texto: "Contado", meses: 1, comision: CONTADO },
  { texto: "3 meses", meses: 3, comision: MESES_3 },
  { texto: "6 meses", meses: 6, comision: MESES_6 },
  { texto: "9 meses", meses: 9, comision: MESES_9 },
  { texto: "12 meses", meses: 12, comision: MESES_12 },
];
