import {
  MetricUnit,
  ImperialUnit,
  StatusType,
  IconType,
} from "app/constants/enums";
import { z } from "zod";

const CustomFileSchema = z.object({
  id: z.string().nullable(),
  url: z.union([z.instanceof(File), z.string()]).nullable(),
});

export const VariantSchema = z
  .object({
    id: z.number(),
    name: z.string().min(1, "Variant name is required"),
    glbFile: CustomFileSchema.nullable(),
    usdzFile: CustomFileSchema.nullable().optional(),
    iconFile: CustomFileSchema.nullable(),
    iconColour: z.string().optional(),
    iconType: z.nativeEnum(IconType),
  })
  .superRefine((data, ctx) => {
    // GLB file must have URL
    if (!data.glbFile?.url) {
      ctx.addIssue({
        path: ["glbFile", "url"],
        message: "GLB file is required",
        code: z.ZodIssueCode.custom,
      });
    }

    if (data.iconType === IconType.UploadImage && data.iconFile?.url === null) {
      ctx.addIssue({
        path: ["iconFile"],
        message: "Either icon image or icon colour is required",
        code: z.ZodIssueCode.custom,
      });
    }
  });

export const ProductVisualiserSchema = z
  .object({
    name: z.string().min(1, "Visualiser Name is required"),
    metricUnit: z.nativeEnum(MetricUnit),
    imperialUnit: z.nativeEnum(ImperialUnit),
    status: z.nativeEnum(StatusType),
    variants: z.array(VariantSchema),
    thumbnailFile: CustomFileSchema.nullable(),
  })
  .superRefine((data, ctx) => {
    if (data.variants.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "At least one variant is required",
        path: ["variants", -1, "variants"],
      });
      return;
    }

    const hasVariantErrors = data.variants.some((variant, index) => {
      const result = VariantSchema.safeParse(variant);
      return !result.success;
    });

    if (hasVariantErrors) {
      return;
    }

    if (!data.thumbnailFile?.url) {
      ctx.addIssue({
        path: ["thumbnailFile", "url"],
        message: "Thumbnail image is required",
        code: z.ZodIssueCode.custom,
      });
    }
  });
