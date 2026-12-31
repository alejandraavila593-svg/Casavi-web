const pesos = new Intl.NumberFormat("es-MX", {
  style: "currency",
  currency: "MXN",
  maximumFractionDigits: 0,
});

export const textoPrecio = ({ precio }: { precio: number }) => pesos.format(precio);
