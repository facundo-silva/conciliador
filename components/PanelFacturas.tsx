"use client";

import { useState } from "react";
import Resumen from "@/components/Resumen";
import TarjetaFactura from "@/components/TarjetaFactura";
import { calcularTotal, facturasIniciales } from "@/lib/facturas";

export default function PanelFacturas() {
  const [facturas, setFacturas] = useState(facturasIniciales);

  // Se queda solo con las facturas sin pagar
  const pendientes = facturas.filter((factura) => !factura.pagada);

  // Crea una lista nueva donde solo cambia la factura elegida
  function cambiarEstado(id: number) {
    setFacturas(
      facturas.map((factura) =>
        factura.id === id ? { ...factura, pagada: !factura.pagada } : factura,
      ),
    );
  }

  return (
    <>
      <div className="mt-6 flex gap-4">
        <Resumen titulo="Total" monto={calcularTotal(facturas)} />
        <Resumen titulo="Pendiente de cobro" monto={calcularTotal(pendientes)} />
      </div>

      <div className="mt-6 space-y-3">
        {facturas.map((factura) => (
          <TarjetaFactura
            key={factura.id}
            factura={factura}
            alCambiar={cambiarEstado}
          />
        ))}
      </div>
    </>
  );
}