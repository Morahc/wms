"use client";

import { AlertCircle, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  getNextShipmentStatus,
  isFinalShipmentStatus,
  nextStatusLabels,
  statusReceiptTitles,
} from "@/features/shipments/utils";
import { useReceipt } from "@/components/receipt/receipt-provider";
import { Shipment } from "@/types/api";

type Props = { shipment: Pick<Shipment, "id" | "shipmentNumber" | "status"> };

export function ShipmentDetailActions({ shipment }: Props) {
  const { shipmentNumber, status } = shipment;
  const acknowledge = useReceipt();
  const nextStatus = getNextShipmentStatus(status);

  if (isFinalShipmentStatus(status)) {
    return null;
  }

  return (
    <div className="flex gap-2">
      {nextStatus && (
        <Button
          size="sm"
          onClick={() =>
            acknowledge({ title: statusReceiptTitles[nextStatus], subject: shipmentNumber })
          }
        >
          <CheckCircle2 /> {nextStatusLabels[nextStatus]}
        </Button>
      )}
      <Button
        size="sm"
        variant={"destructive"}
        onClick={() =>
          acknowledge({
            title: statusReceiptTitles.cancelled,
            subject: shipmentNumber,
            tone: "removed",
          })
        }
      >
        <AlertCircle /> Cancel shipment
      </Button>
    </div>
  );
}
