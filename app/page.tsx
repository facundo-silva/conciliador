import PanelFacturas from "@/components/PanelFacturas";

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-12">
      <h1 className="text-3xl font-bold">Mis facturas</h1>
      <p className="mt-1 text-gris">Así se ven tus cobros.</p>
      <PanelFacturas />
    </main>
  );
}