import { ArrowLeft, ArrowRight, Box, Calendar, MapPin, Truck } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ShipmentDetailActions } from "@/features/shipments/components/shipment-detail-actions";
import { dummyShipments } from "@/features/shipments/data";
import { shipmentStatusVariants } from "@/features/shipments/utils";
import { users } from "@/features/user/data";
import { cn, formatDateTime, formatLabel, formatter } from "@/lib/utils";

export default async function ShipmentDetails(props: PageProps<"/shipments/[shipmentId]">) {
  const { shipmentId } = await props.params;

  const shipment = dummyShipments.find((item) => item.id === shipmentId);

  if (!shipment) {
    return notFound();
  }

  const { originLocation } = shipment;
  const createdBy = users.find((user) => user.id === shipment.createdBy)?.name ?? shipment.createdBy;

  const dates = [
    { label: "Created By", value: createdBy },
    { label: "Created At", value: formatDateTime(shipment.createdAt) },
    { label: "Estimated Ship Date", value: formatDateTime(shipment.estimatedShipDate) },
    shipment.actualShipDate && {
      label: "Actual Ship Date",
      value: formatDateTime(shipment.actualShipDate),
    },
    { label: "Estimated Delivery Date", value: formatDateTime(shipment.estimatedDeliveryDate) },
    shipment.actualDeliveryDate && {
      label: "Actual Delivery Date",
      value: formatDateTime(shipment.actualDeliveryDate),
    },
    { label: "Updated At", value: formatDateTime(shipment.updatedAt) },
  ].filter((row) => !!row);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <Link href={"/shipments"} className={cn(buttonVariants({ variant: "link" }), "text-sm")}>
          <ArrowLeft /> Back to Shipments
        </Link>
      </div>
      <Card>
        <CardContent className="flex flex-col gap-4">
          <div className="flex items-center justify-between w-full">
            <h1 className="page-title">{shipment.shipmentNumber}</h1>
            <div className="flex gap-2">
              <Badge variant={shipmentStatusVariants[shipment.status]} className="capitalize">
                {formatLabel(shipment.status)}
              </Badge>
              {shipment.priority && (
                <Badge variant={"secondary"} className="capitalize">
                  Priority: {shipment.priority}
                </Badge>
              )}
            </div>
          </div>
          <div className="flex items-center justify-between flex-1">
            <Badge variant={"secondary"}>
              {shipment.type === "transfer" ? "Transfer Shipment" : "Customer Order"}
            </Badge>
            <ShipmentDetailActions
              shipment={{
                id: shipment.id,
                shipmentNumber: shipment.shipmentNumber,
                status: shipment.status,
              }}
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="flex flex-col items-start gap-4">
            <div className="flex items-center justify-between gap-2">
              <Box />
              <h4 className="text-lg font-medium">Shipment Items</h4>
            </div>
            <p className="text-sm text-muted-foreground">
              {shipment.itemCount} {shipment.itemCount === 1 ? "item" : "items"} in this shipment
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex flex-col items-start gap-2">
            <div className="flex items-center gap-2">
              <MapPin />
              <h4 className="text-lg font-medium">Location Information</h4>
            </div>

            <ul className="w-full space-y-2 text-sm">
              <li className="flex items-start gap-4 py-2">
                <ArrowLeft className="size-6 text-muted-foreground" />
                <div className="space-y-1">
                  <p className="text-sm">Origin</p>
                  <p className="font-semibold">{originLocation.name}</p>
                  <p className="font-normal text-muted-foreground capitalize">
                    <Badge variant={"code"}>{originLocation.code}</Badge> {originLocation.type}
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-4 py-2">
                <ArrowRight className="size-6 text-muted-foreground" />
                {shipment.type === "transfer" ? (
                  <div className="space-y-1">
                    <p className="text-sm">Destination</p>
                    <p className="font-semibold">{shipment.destinationLocation.name}</p>
                    <p className="font-normal text-muted-foreground capitalize">
                      <Badge variant={"code"}>{shipment.destinationLocation.code}</Badge>{" "}
                      {shipment.destinationLocation.type}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className="text-sm">Customer</p>
                    <p className="font-semibold">{shipment.customerInfo.name}</p>
                    <p className="text-muted-foreground">
                      {shipment.customerInfo.address.street}, {shipment.customerInfo.address.city},{" "}
                      {shipment.customerInfo.address.state} {shipment.customerInfo.address.postalCode}
                    </p>
                    <p className="text-muted-foreground">
                      {[shipment.customerInfo.phone, shipment.customerInfo.email]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                )}
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {shipment.type === "customer_order" && (
        <Card>
          <CardContent className="flex flex-col items-start gap-2">
            <div className="flex items-center gap-2">
              <Truck />
              <h4 className="text-lg font-medium">Shipping</h4>
            </div>
            <ul className="w-full grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 text-sm">
              {[
                { label: "Carrier", value: shipment.carrier },
                { label: "Tracking Number", value: shipment.trackingNumber },
                { label: "Shipping Method", value: shipment.shippingMethod },
                { label: "Signature Required", value: shipment.requiresSignature ? "Yes" : "No" },
                { label: "Shipping Cost", value: formatter.format(shipment.shippingCost) },
                { label: "Handling Fee", value: formatter.format(shipment.handlingFee) },
                { label: "Total Cost", value: formatter.format(shipment.totalCost) },
              ].map(({ label, value }) => (
                <li key={label} className="space-y-1 py-2">
                  <p className="text-muted-foreground">{label}</p>
                  <p className="font-medium text-sm">{value}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="flex flex-col items-start gap-2">
            <div className="flex items-center gap-2">
              <Calendar />
              <h4 className="text-lg font-medium">Details</h4>
            </div>
            <ul className="w-full divide-y text-sm">
              {dates.map(({ label, value }) => (
                <li key={label} className="space-y-1 py-2">
                  <p className="text-muted-foreground">{label}</p>
                  <p className="font-medium text-sm">{value}</p>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex flex-col items-start gap-2">
            <h4 className="text-lg font-medium">Notes</h4>
            <ul className="w-full divide-y text-sm">
              <li className="space-y-2 py-4">
                <p className="text-muted-foreground">Notes</p>
                <p className="font-medium text-sm">{shipment.notes || "None"}</p>
              </li>
              <li className="space-y-2 py-4">
                <p className="text-muted-foreground">Internal Notes</p>
                <p className="font-medium text-sm">{shipment.internalNotes || "None"}</p>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
