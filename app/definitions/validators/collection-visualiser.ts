import z from "zod";

export const CollectionVisualiserSchema = z
  .object({
    name: z.string().min(1, "Visualiser Name is required"),
  })
  