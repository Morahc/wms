"use client";

import { ColumnDef } from "@tanstack/react-table";

import { DataTable } from "@/components/shared/data-table";
import { Location } from "@/types/api";
import { locationTypes } from "../data";

interface LocationTableProps {
  columns: ColumnDef<Location>[];
  data: Location[];
}

export function LocationTable({ columns, data }: LocationTableProps) {
  return (
    <DataTable
      columns={columns}
      data={data}
      search={{ column: "name", placeholder: "Filter locations..." }}
      filters={[{ column: "type", title: "Type", options: locationTypes }]}
    />
  );
}
