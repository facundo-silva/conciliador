import type { Factura } from "@/lib/facturas";

type Props = {
  factura: Factura;
  alCambiar: (id: number) => void;
};

export default function TarjetaFactura({ factura, alCambiar }: Props) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-gray-300 p-4">
      <div>
        <p className="font-semibold">{factura.cliente}</p>
        <p>{factura.monto} USD</p>
      </div>

      <div className="flex items-center gap-3">
        <span
          className={
            factura.pagada
              ? "rounded-full bg-green-100 px-3 py-1 text-sm text-green-800"
              : "rounded-full bg-amber-100 px-3 py-1 text-sm text-amber-800"
          }
        >
          {factura.pagada ? "Pagada" : "Pendiente"}
        </span>
        <button
          type="button"
          onClick={() => alCambiar(factura.id)}
          className="cursor-pointer rounded-lg bg-blue-600 px-3 py-1 text-sm text-white hover:bg-blue-700"
        >
          {factura.pagada ? "Deshacer" : "Marcar pagada"}
        </button>
      </div>
    </div>
  );
}