type Props = {
  total: number;
  pendiente: number;
};

export default function Resumen({ total, pendiente }: Props) {
  const cobrado = total - pendiente;
  // Evita dividir entre cero si todavía no hay facturas
  const porcentaje = total === 0 ? 0 : (cobrado / total) * 100;

  return (
    <section className="mt-8 rounded-3xl bg-pizarra p-8 text-suave">
      <p className="font-medium">Pendiente de cobro</p>
      <p className="mt-1 text-5xl font-bold text-naranja">{pendiente} USD</p>

      <div className="mt-6 h-2.5 overflow-hidden rounded-full bg-naranja">
        <div
          className="h-full bg-ocre transition-all duration-500"
          style={{ width: `${porcentaje}%` }}
        />
      </div>

      <p className="mt-4 text-sm font-medium">
        Cobraste {cobrado} de {total} USD
      </p>
    </section>
  );
}