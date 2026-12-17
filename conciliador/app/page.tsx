type Factura = {
  cliente: string;
  monto: number;
  pagada: boolean;
};

const facturas: Factura[] = [
  { cliente: "Café del Puerto", monto: 120, pagada: true },
  { cliente: "Librería Sur", monto: 85, pagada: false },
  { cliente: "Estudio Norte", monto: 200, pagada: false },
];

// Suma los montos de la lista que reciba
function calcularTotal(lista: Factura[]): number {
  let total = 0;
  for (const factura of lista) {
    total += factura.monto;
  }
  return total;
}

export default function Home() {
  // Se queda solo con las facturas sin pagar
  const pendientes = facturas.filter((factura) => !factura.pagada);

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Mis facturas</h1>

      {facturas.map((factura) => (
        <p key={factura.cliente}>
          {factura.cliente}: {factura.monto} USD (
          {factura.pagada ? "Pagada" : "Pendiente"})
        </p>
      ))}

      <p className="mt-4 font-bold">Total: {calcularTotal(facturas)} USD</p>
      <p className="font-bold">
        Pendiente de cobro: {calcularTotal(pendientes)} USD
      </p>
    </main>
  );
}

