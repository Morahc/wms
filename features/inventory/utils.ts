import { StockLevel } from "@/types/api";

// Low once the available quantity reaches the reorder point (if one is set)
export function isLowStock({ availableQuantity, reorderPoint }: StockLevel) {
  return reorderPoint !== undefined && availableQuantity <= reorderPoint;
}
