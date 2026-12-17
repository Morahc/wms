"use client";

import { ColumnDef } from "@tanstack/react-table";

import { DataTable } from "@/components/shared/data-table";
import { Shipment } from "@/types/api";

interface ShipmentTableProps {
  columns: ColumnDef<Shipment>[];
  data: Shipment[];
}

export function ShipmentTable({ columns, data }: ShipmentTableProps) {
  return <DataTable columns={columns} data={data} />;
}
