type Factura = {
  cliente: string;
  monto: number;
};

const facturas: Factura[] = [
  { cliente: "Café del Puerto", monto: 120 },
  { cliente: "Librería Sur", monto: 85 },
  { cliente: "Tienda Verde", monto: 200 },
];

export default function Home() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Mis facturas</h1>
      {facturas.map((factura) => (
        <p key={factura.cliente}>
          {factura.cliente}: {factura.monto} USD
        </p>
      ))}
    </main>
  );
}