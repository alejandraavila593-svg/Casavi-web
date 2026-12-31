const pesos = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

export const textoPrecio = ({ precio }: { precio: number }) => pesos.format(precio);

const pesosConCentavos = new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN" });

/** Total con comisión y pago mensual, ya con formato y redondeados al centavo. */
export function calcularPago(precio: number, comision: number, meses: number) {
  const totalCentavos = Math.round(precio * (100 + comision));
  return {
    total: pesosConCentavos.format(totalCentavos / 100),
    mensual: pesosConCentavos.format(Math.round(totalCentavos / meses) / 100),
  };
}
