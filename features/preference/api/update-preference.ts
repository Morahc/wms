import { fonts } from "@/config/fonts";
import { themes } from "@/config/preferences";
import { z } from "zod";

export const updatePreferenceInputSchema = z.object({
  font: z.enum(fonts),
  theme: z.enum(themes),
});

export type UpdatePreferenceInput = z.TypeOf<typeof updatePreferenceInputSchema>;
