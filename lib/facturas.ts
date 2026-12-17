export type Factura = {
  id: number;
  cliente: string;
  monto: number;
  pagada: boolean;
};

export const facturasIniciales: Factura[] = [
  { id: 1, cliente: "Café del Puerto", monto: 120, pagada: true },
  { id: 2, cliente: "Librería Sur", monto: 85, pagada: false },
  { id: 3, cliente: "Estudio Norte", monto: 200, pagada: false },
];

// Suma los montos de la lista que reciba
export function calcularTotal(lista: Factura[]): number {
  let total = 0;
  for (const factura of lista) {
    total += factura.monto;
  }
  return total;
}