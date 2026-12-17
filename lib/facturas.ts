export type Factura = {
  cliente: string;
  monto: number;
  pagada: boolean;
};

export const facturas: Factura[] = [
  { cliente: "Café del Puerto", monto: 120, pagada: true },
  { cliente: "Librería Sur", monto: 85, pagada: false },
  { cliente: "Estudio Norte", monto: 200, pagada: false },
];

// Suma los montos de la lista que reciba
export function calcularTotal(lista: Factura[]): number {
  let total = 0;
  for (const factura of lista) {
    total += factura.monto;
  }
  return total;
}