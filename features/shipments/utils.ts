import { VariantProps } from "class-variance-authority";

import { badgeVariants } from "@/components/ui/badge";
import { ShipmentStatus } from "@/types/api";

// Kept out of the "use client" column file so server components can import it too
export const shipmentStatusVariants: Record<
  ShipmentStatus,
  VariantProps<typeof badgeVariants>["variant"]
> = {
  draft: "secondary",
  pending: "warning",
  in_transit: "info",
  cancelled: "destructive",
  failed: "destructive",
  delivered: "success",
  out_for_delivery: "info",
  confirmed: "success",
};

const finalStatuses: ShipmentStatus[] = ["delivered", "cancelled", "failed"];

export function isFinalShipmentStatus(status: ShipmentStatus) {
  return finalStatuses.includes(status);
}

// The status a shipment moves to next, or null once it's finished
export function getNextShipmentStatus(status: ShipmentStatus) {
  if (status === "in_transit" || status === "out_for_delivery") return "delivered" as const;
  if (isFinalShipmentStatus(status)) return null;
  return "in_transit" as const;
}

export const nextStatusLabels = {
  in_transit: "Mark in transit",
  delivered: "Mark delivered",
} as const;

// Receipt titles reuse the action's wording: "Mark delivered" -> "Shipment marked delivered"
export const statusReceiptTitles = {
  in_transit: "Shipment marked in transit",
  delivered: "Shipment marked delivered",
  cancelled: "Shipment cancelled",
} as const;
