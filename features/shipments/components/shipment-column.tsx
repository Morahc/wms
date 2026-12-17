"use client";

import Link from "next/link";
import { useState } from "react";
import { ColumnDef } from "@tanstack/react-table";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Shipment } from "@/types/api";
import { ArrowRight, CircleCheck, CircleX, Dot, Ellipsis, Trash, View } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ConfirmDialog } from "@/components/confirm-dialog";
import {
  getNextShipmentStatus,
  isFinalShipmentStatus,
  nextStatusLabels,
  shipmentStatusVariants,
  statusReceiptTitles,
} from "@/features/shipments/utils";
import { useReceipt } from "@/components/receipt/receipt-provider";
import { formatLabel } from "@/lib/utils";

export const columns: ColumnDef<Shipment>[] = [
  {
    accessorKey: "shipmentNumber",
    header: "Number",
    cell: ({ row }) => (
      <span className="font-mono text-xs font-medium">{row.original.shipmentNumber}</span>
    ),
  },
  {
    accessorKey: "type",
    header: "Shipment Type",
    cell: ({ row }) => {
      return <span className="capitalize">{formatLabel(row.original.type)}</span>;
    },
  },
  {
    accessorKey: "name",
    header: "Destination",
    cell: ({ row }) => {
      const type = row.original.type;

      if (type == "transfer") {
        const { originLocation, destinationLocation } = row.original;

        return (
          <span className="flex items-center gap-2">
            <p className="font-mono text-xs text-muted-foreground">{originLocation.code}</p>{" "}
            <ArrowRight size={12} />
            <Badge variant={"code"}>{destinationLocation.code}</Badge>
          </span>
        );
      }

      if (type == "customer_order") {
        const { customerInfo } = row.original;

        return (
          <div className="flex items-center gap-1">
            <p className="text-sm">{customerInfo.name}</p> <Dot />
            <p>
              {customerInfo.address.city}, {customerInfo.address.state}
            </p>
          </div>
        );
      }
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;

      return (
        <Badge variant={shipmentStatusVariants[status] || "success"} className="capitalize">
          {formatLabel(status)}
        </Badge>
      );
    },
  },
  {
    accessorKey: "itemCount",
    header: "Items",
  },
  {
    id: "actions",
    cell: ({ row }) => <ShipmentRowActions shipment={row.original} />,
  },
];

function ShipmentRowActions({ shipment }: { shipment: Shipment }) {
  const { id, shipmentNumber, status } = shipment;
  const [confirmDelete, setConfirmDelete] = useState(false);
  const acknowledge = useReceipt();
  const viewLink = { href: `/shipments/${id}`, label: "View shipment" };
  const nextStatus = getNextShipmentStatus(status);

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="data-[state=open]:bg-muted flex h-8 w-8 p-0">
            <Ellipsis size={16} />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="[&_[data-slot=dropdown-menu-item]]:text-xs">
          <DropdownMenuItem asChild>
            <Link href={`/shipments/${id}`}>
              View
              <DropdownMenuShortcut>
                <View className="size-3.5" />
              </DropdownMenuShortcut>
            </Link>
          </DropdownMenuItem>
          {nextStatus && (
            <DropdownMenuItem
              onClick={() =>
                acknowledge({
                  title: statusReceiptTitles[nextStatus],
                  subject: shipmentNumber,
                  link: viewLink,
                })
              }
            >
              {nextStatusLabels[nextStatus]}
              <DropdownMenuShortcut>
                <CircleCheck className="size-3.5" />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          )}
          {!isFinalShipmentStatus(status) && (
            <DropdownMenuItem
              onClick={() =>
                acknowledge({
                  title: statusReceiptTitles.cancelled,
                  subject: shipmentNumber,
                  link: viewLink,
                  tone: "removed",
                })
              }
            >
              Cancel shipment
              <DropdownMenuShortcut>
                <CircleX className="size-3.5" />
              </DropdownMenuShortcut>
            </DropdownMenuItem>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={() => setConfirmDelete(true)}>
            Delete
            <DropdownMenuShortcut>
              <Trash className="size-3.5" />
            </DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
      <ConfirmDialog
        destructive
        open={confirmDelete}
        onOpenChange={setConfirmDelete}
        handleConfirm={() => {
          setConfirmDelete(false);
          acknowledge({ title: "Shipment deleted", subject: shipmentNumber, tone: "removed" });
        }}
        className="max-w-md"
        title={`Delete shipment ${shipmentNumber}?`}
        desc="This action cannot be undone."
        confirmText="Delete"
      />
    </>
  );
}
