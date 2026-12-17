import Resumen from "@/components/Resumen";
import TarjetaFactura from "@/components/TarjetaFactura";
import { calcularTotal, facturas } from "@/lib/facturas";

export default function Home() {
  // Se queda solo con las facturas sin pagar
  const pendientes = facturas.filter((factura) => !factura.pagada);

  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <h1 className="text-2xl font-bold">Mis facturas</h1>

      <div className="mt-6 flex gap-4">
        <Resumen titulo="Total" monto={calcularTotal(facturas)} />
        <Resumen titulo="Pendiente de cobro" monto={calcularTotal(pendientes)} />
      </div>

      <div className="mt-6 space-y-3">
        {facturas.map((factura) => (
          <TarjetaFactura key={factura.cliente} factura={factura} />
        ))}
      </div>
    </main>
  );
}