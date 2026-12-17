import type { Factura } from "@/lib/facturas";

type Props = {
  factura: Factura;
};

export default function TarjetaFactura({ factura }: Props) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-gray-300 p-4">
      <div>
        <p className="font-semibold">{factura.cliente}</p>
        <p>{factura.monto} USD</p>
      </div>
      <span
        className={
          factura.pagada
            ? "rounded-full bg-green-100 px-3 py-1 text-sm text-green-800"
            : "rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-800"
        }
      >
        {factura.pagada ? "Pagada" : "Pendiente"}
      </span>
    </div>
  );
}