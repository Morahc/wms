import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { StatBlock } from "@/components/shared/stat-block";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { DataTable } from "@/components/shared/data-table";
import { columns } from "@/features/inventory/components/stock-column";
import { getStockSummary, inventoryItems } from "@/features/inventory/data";
import { cn, formatter } from "@/lib/utils";

export default async function InventoryStock(props: PageProps<"/inventory/[inventoryId]/stock">) {
  const { inventoryId } = await props.params;

  const item = inventoryItems.find((item) => item.id === inventoryId);

  if (!item) {
    return notFound();
  }

  const stockSummary = getStockSummary(item.id);

  const statData = stockSummary && [
    {
      label: "Total Quantity",
      value: stockSummary.totalQuantity,
      description: "Total quantity across locations",
    },
    {
      label: "Total Available",
      value: stockSummary.totalAvailable,
      description: "Total available quantity across locations",
    },
    {
      label: "Total Reserved",
      value: stockSummary.totalReserved,
      description: "Total reserved quantity across locations",
    },
    {
      label: "Total Value",
      value: formatter.format(stockSummary.totalValue),
      description: "Total value across locations",
    },
  ];

  return (
    <div className="space-y-6">
      <Link
        href={`/inventory/${item.id}`}
        className={cn(buttonVariants({ variant: "link" }), "text-sm")}
      >
        <ArrowLeft /> Back to Item
      </Link>
      <div>
        <h2 className="page-title">
          Stock Information for {item.name}
        </h2>
        <p className="text-muted-foreground">View stock levels across locations</p>
      </div>
      <Card className="bg-muted">
        <CardContent>
          <h2 className="text-2xl font-bold">{item.name}</h2>
          <p className="text-muted-foreground">
            {stockSummary
              ? `Stock across ${stockSummary.locationCount} location(s).`
              : "No stock has been recorded for this item yet."}
          </p>
        </CardContent>
      </Card>
      {stockSummary && statData && (
        <>
          <StatBlock data={statData} />
          <DataTable columns={columns} data={stockSummary.locationsWithStock} />
        </>
      )}
    </div>
  );
}
