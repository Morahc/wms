import { z } from "zod";
import { addInventoryInputSchema } from "./add-inventory";

// Stock is managed per location after creation, so edits only cover the item's details
export const updateInventoryInputSchema = addInventoryInputSchema.omit({ initialStock: true });

export type UpdateInventoryInput = z.TypeOf<typeof updateInventoryInputSchema>;
