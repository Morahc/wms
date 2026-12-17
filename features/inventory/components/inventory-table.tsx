"use client";

import { ColumnDef } from "@tanstack/react-table";

import { DataTable } from "@/components/shared/data-table";
import { InventoryItem } from "@/types/api";

interface InventoryTableProps {
  columns: ColumnDef<InventoryItem>[];
  data: InventoryItem[];
}

export function InventoryTable({ columns, data }: InventoryTableProps) {
  return (
    <DataTable
      columns={columns}
      data={data}
      search={{ column: "name", placeholder: "Search inventory..." }}
    />
  );
}
