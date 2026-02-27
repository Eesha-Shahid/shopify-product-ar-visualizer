import { ICollectionVisualiser, IProductVisualiser } from "app/models";
import { BannerState, ItemProps } from "../common/types";
import z, { ZodSafeParseResult } from "zod";
import { CollectionVisualiserSchema } from "app/definitions/validators/collection-visualiser";

/* ---------- Base Types ---------- */
type ValidationResult = ZodSafeParseResult<z.infer<typeof CollectionVisualiserSchema>>;

export type Product = {
  id: string;
  title: string;
  url: string;
  onlineStorePreviewUrl: string;
  vendor: string;
};

export interface PageItem extends Pick<Product, "title"> {
  id: number;
  url: string | null;
  disabled?: boolean;
  type: "page" | "product";
}

/* ---------- Form State ---------- */
interface CollectionVisualiserFormState extends Omit<
  ICollectionVisualiser,
  "id" | "shop" | "pages" | "productVisualisers"
> {
  pages: ItemProps[];
  connectedPages: number[];

  visualisers: (IProductVisualiser & ItemProps)[];
  connectedVisualisers: number[];
}

interface CollectionVisualiserState {
  initialData: CollectionVisualiserFormState | null;
  validation: ZodSafeParseResult<
    z.infer<typeof CollectionVisualiserSchema>
  > | null,
  modalVisibility: boolean;
  bannerState: BannerState;
  isDirty: boolean;
  leaveDirty: boolean;
}

/* ---------- Props ---------- */
interface CollectionVisualiserFormProps {
  data: CollectionVisualiserFormState;
  setData: React.Dispatch<React.SetStateAction<CollectionVisualiserFormState>>;
  bannerState: BannerState;
  setBannerState: (paylod: BannerState) => void;
  validation: ValidationResult | null;
  onBack: () => void;
}

/* ---------- Exports ---------- */
export type {
  // Form States
  CollectionVisualiserFormState,
  CollectionVisualiserState,

  // Props
  CollectionVisualiserFormProps,
};
