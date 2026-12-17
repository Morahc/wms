import { Activity, ArrowLeft, ArrowRight, Box, ChartColumn, Mail, MapPin, Phone, User } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { activityLogs } from "@/features/activity/data";
import { getLocationStock, inventoryItems } from "@/features/inventory/data";
import { isLowStock } from "@/features/inventory/utils";
import { LocationDetailActions } from "@/features/location/components/location-detail-actions";
import { LocationDialogs } from "@/features/location/components/location-dialogs";
import { locations } from "@/features/location/data";
import { cn, formatDateTime, formatter } from "@/lib/utils";

export default async function LocationDetails(props: PageProps<"/locations/[locationId]">) {
  const { locationId } = await props.params;

  const location = locations.find((item) => item.id === locationId);

  if (!location) {
    return notFound();
  }

  const { address, contactInfo } = location;

  const stock = getLocationStock(location.id);
  const stockValue = stock.reduce((total, level) => {
    const unitCost = inventoryItems.find((item) => item.id === level.inventoryItem.id)?.unitCost ?? 0;
    return total + level.quantity * unitCost;
  }, 0);
  const lowStockCount = stock.filter(isLowStock).length;
  const outOfStockCount = stock.filter((level) => level.availableQuantity === 0).length;
  const itemCount = (count: number) => `${count} ${count === 1 ? "item" : "items"}`;

  const recentActivity = activityLogs
    .filter(
      (log) =>
        log.locationId === location.id ||
        (log.entityType === "location" && log.entityId === location.id)
    )
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <LocationDialogs />
      <div className="flex justify-between items-center">
        <Link href={"/locations"} className={cn(buttonVariants({ variant: "link" }), "text-sm")}>
          <ArrowLeft /> Back to Locations
        </Link>
        <LocationDetailActions location={location} />
      </div>
      <Card>
        <CardContent className="flex flex-col items-start gap-2">
          <div className="flex items-center justify-between w-full">
            <h1 className="page-title">{location.name}</h1>
            <div className="flex gap-2">
              <Badge className="capitalize">{location.type}</Badge>
              <Badge variant={location.active ? "success" : "destructive"}>
                {location.active ? "Active" : "Inactive"}
              </Badge>
            </div>
          </div>
          <Badge variant={"code"}>{location.code}</Badge>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="flex flex-col items-start gap-4">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center justify-between gap-2">
                <Box />
                <h4 className="text-lg font-medium">Inventory Summary</h4>
              </div>
              <Link
                href={"/inventory"}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "text-xs")}
              >
                View Inventory <ArrowRight />
              </Link>
            </div>
            <ul className="w-full space-y-2 text-sm">
              <li className="flex justify-between items-center">
                <p>Items Stocked:</p>
                <p className="text-muted-foreground">{itemCount(stock.length)}</p>
              </li>
              <li className="flex justify-between items-center">
                <p>Low Stock Items:</p>
                <p className="text-muted-foreground">{itemCount(lowStockCount)}</p>
              </li>
              <li className="flex justify-between items-center">
                <p>Out of Stock Items:</p>
                <p className="text-muted-foreground">{itemCount(outOfStockCount)}</p>
              </li>
              <li className="flex justify-between items-center">
                <p>Total value:</p>
                <p className="text-muted-foreground">{formatter.format(stockValue)}</p>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex flex-col items-start gap-2">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <ChartColumn />
                <h4 className="text-lg font-medium">Recent Activity</h4>
              </div>
              <Link
                href={"/activity-log"}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "text-xs")}
              >
                View Activity <ArrowRight />
              </Link>
            </div>

            {recentActivity.length > 0 ? (
              <ul className="w-full space-y-2 text-sm">
                {recentActivity.map((log) => (
                  <li key={log.id} className="flex items-center gap-4 py-2">
                    <Activity className="size-4.5 shrink-0 text-muted-foreground" />
                    <div className="space-y-1">
                      <p className="font-medium">{log.description}</p>
                      <p className="text-muted-foreground">{formatDateTime(log.createdAt)}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-2 text-sm text-muted-foreground">
                No recent activity at this location.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card>
          <CardContent className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <MapPin />
              <h4 className="text-lg font-medium">Address</h4>
            </div>
            <div className="text-sm [&_p]:py-4 divide-y">
              <p className="font-medium">{address.street}</p>
              <p>
                {address.city}, {address.state} {address.postalCode}
              </p>
              <p>{address.country}</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="flex flex-col items-start gap-2">
            <h4 className="text-lg font-medium">Contact Information</h4>
            <ul className="w-full divide-y text-sm">
              <li className="flex items-center gap-4 py-2">
                <User className="size-4.5 text-muted-foreground" />
                <div className="space-y-1">
                  <p className="text-muted-foreground">Manager</p>
                  <p className="font-medium">{contactInfo.managerName}</p>
                </div>
              </li>
              <li className="flex items-center gap-4 py-2">
                <Phone className="size-4.5 text-muted-foreground" />
                <div className="space-y-1">
                  <p className="text-muted-foreground">Phone</p>
                  <a href={`tel:${contactInfo.phone}`} className="font-medium hover:underline">
                    {contactInfo.phone}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-4 py-2">
                <Mail className="size-4.5 text-muted-foreground" />
                <div className="space-y-1">
                  <p className="text-muted-foreground">Email</p>
                  <a href={`mailto:${contactInfo.email}`} className="font-medium hover:underline">
                    {contactInfo.email}
                  </a>
                </div>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardContent className="flex flex-col items-start gap-2">
          <h4 className="text-lg font-medium">Timeline</h4>
          <ul className="w-full divide-y text-sm">
            <li className="flex items-center gap-4 py-4">
              <p className="text-muted-foreground">Created</p>
              <p className="font-medium">{formatDateTime(location.createdAt)}</p>
            </li>
            <li className="flex items-center gap-4 py-4">
              <p className="text-muted-foreground">Last Updated</p>
              <p className="font-medium">{formatDateTime(location.updatedAt)}</p>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
