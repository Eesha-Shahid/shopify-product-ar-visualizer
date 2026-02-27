import { IProduct, IProductVisualiser, IVariant } from "app/models";
import { BannerState } from "../common/types";
import { ErrorPayload } from "app/utils";
import { IconType } from "app/constants/enums";
import { ProductVisualiserSchema } from "app/definitions/validators/product-visualiser";
import z, { ZodSafeParseResult } from "zod";

// /* ---------- Base Types ---------- */
type ValidationResult = ZodSafeParseResult<z.infer<typeof ProductVisualiserSchema>>;


/* ---------- Form State ---------- */
interface ProductVisualiserFormState extends Omit<
  IProductVisualiser,
  "id" | "shop" | "variants"
> {
  variants: (IVariant & { iconType: IconType })[];
}

interface ProductVisualiserState {
  initialData: ProductVisualiserFormState | null;
  validation: ZodSafeParseResult<
    z.infer<typeof ProductVisualiserSchema>
  > | null,
  modalVisibility: boolean;
  bannerState: BannerState;
}

/* ---------- Props ---------- */
interface ProductVisualiserFormProps {
  data: ProductVisualiserFormState;
  setData: React.Dispatch<React.SetStateAction<ProductVisualiserFormState>>;
  bannerState: BannerState;
  setBannerState: (paylod: BannerState) => void;
  validation: ValidationResult | null;
  onBack: () => void;
}

interface VariantListProps {
  variants: (IVariant & { iconType: IconType })[];
  setVariants: React.Dispatch<React.SetStateAction<(IVariant & { iconType: IconType })[]>>;
  inlineError?: boolean;
  error?: Omit<ErrorPayload, "field" | "index"> & {
    field: string;
    index: number;
  };
}

export type {
  // Form States
  ProductVisualiserFormState,
  ProductVisualiserState,

  // Props
  ProductVisualiserFormProps,
  VariantListProps
}