import { z } from "zod";

export const generateEmailSchema = z.object({
  // No input required for generation currently, but schema is ready for future
});

export const retentionSettingsSchema = z.object({
  retention: z.enum(["30_days", "90_days", "1_year"]),
});
