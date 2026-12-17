import { z } from "zod";

export const addInventoryStockInputSchema = z.object({
  location: z.string().min(1, {
    message: "Location is required",
  }),
  quantity: z.coerce
    .number<number>()
    .int("Quantity must be a whole number")
    .gt(0, "Quantity must be greater than zero"),
  reason: z.string().min(1, "Stock reason is required"),
  notes: z.string(),
});

export type AddInventoryStockInput = z.TypeOf<typeof addInventoryStockInputSchema>;
