type Props = {
  titulo: string;
  monto: number;
};

export default function Resumen({ titulo, monto }: Props) {
  return (
    <div className="flex-1 rounded-lg border border-gray-300 p-4">
      <p className="text-sm">{titulo}</p>
      <p className="text-2xl font-bold">{monto} USD</p>
    </div>
  );
}