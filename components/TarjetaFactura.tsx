import type { Factura } from "@/lib/facturas";

type Props = {
  factura: Factura;
  alCambiar: (id: number) => void;
};

export default function TarjetaFactura({ factura, alCambiar }: Props) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-white p-5">
      <div className="flex items-center gap-4">
        <div
          aria-hidden="true"
          className="flex size-11 items-center justify-center rounded-full bg-suave text-lg font-bold"
        >
          {factura.cliente[0]}
        </div>
        <div>
          <p className="font-semibold">{factura.cliente}</p>
          <p className="text-sm text-gris">{factura.monto} USD</p>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span
          className={`w-24 rounded-full py-1 text-center text-sm font-semibold ${
            factura.pagada ? "bg-ocre" : "bg-naranja"
          }`}
        >
          {factura.pagada ? "Pagada" : "Pendiente"}
        </span>
        <button
          type="button"
          onClick={() => alCambiar(factura.id)}
          className={`w-36 cursor-pointer rounded-full py-2 text-sm font-semibold transition-opacity hover:opacity-80 ${
            factura.pagada ? "bg-suave" : "bg-pizarra text-white"
          }`}
        >
          {factura.pagada ? "Deshacer" : "Marcar pagada"}
        </button>
      </div>
    </div>
  );
}