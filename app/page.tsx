import PanelFacturas from "@/components/PanelFacturas";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl p-8">
      <h1 className="text-2xl font-bold">Mis facturas</h1>
      <PanelFacturas />
    </main>
  );
}