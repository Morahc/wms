import { AlertTriangle, DollarSign, Package } from "lucide-react";

import { StatBlock } from "@/components/shared/stat-block";
import { InventoryButtons } from "@/features/inventory/components/inventory-buttons";
import { columns } from "@/features/inventory/components/inventory-column";
import { InventoryDialogs } from "@/features/inventory/components/inventory-dialogs";
import { InventoryTable } from "@/features/inventory/components/inventory-table";
import { inventoryItems, stockTotals } from "@/features/inventory/data";
import { formatter } from "@/lib/utils";

const statData = [
  {
    label: "Total Value",
    value: formatter.format(stockTotals.value),
    description: "Value of the stock on hand",
    Icon: DollarSign,
  },
  {
    label: "Total Stock",
    value: stockTotals.quantity.toLocaleString("en-US"),
    description: "Units across all locations",
    Icon: Package,
  },
  {
    label: "Low Stock Alert",
    value: stockTotals.lowStockLocations,
    description: "Locations at or below an item's reorder point",
    Icon: AlertTriangle,
  },
];

export default function Inventory() {
  return (
    <div className="flex flex-col gap-y-3 md:gap-y-6 h-full">
      <div className="flex flex-col md:flex-row gap-3 justify-between md:items-center">
        <div>
          <h2 className="page-title">Inventory Management</h2>
          <p className="text-muted-foreground text-sm md:text-base">
            Manage your inventory items and stock levels
          </p>
        </div>
        <InventoryButtons />
      </div>
      <StatBlock className="lg:grid-cols-3" data={statData} />
      <div className="space-y-6">
        <InventoryTable columns={columns} data={inventoryItems} />
      </div>
      <InventoryDialogs />
    </div>
  );
}
