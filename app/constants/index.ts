// import type { IndexFiltersProps } from "@shopify/polaris";
import { AcceptedFileType, AppTabs, FileUploadType, PlanType, StatusType, ToneValue } from "./enums";

export const TabRoutes: Record<AppTabs, string> = {
  [AppTabs.PRODUCT_VISUALISERS]: "/app/product-visualisers",
  [AppTabs.COLLECTION_VISUALISERS]: "/app/collection-visualisers",
  [AppTabs.CREATE_3D_MODELS]: "/app/create-3d-models",
  [AppTabs.PLANS]: "/app/plans",
  [AppTabs.SETTINGS]: "/app/settings",
};

export const imperialLabels = {
  INCHES: 'Inches',
  FEET: 'Feet',
};

export const metricLabels = {
  MM: 'Millimeter',
  CM: 'Centimeter',
  M: 'Meter',
};

export const iconlabels = ['Upload Image', 'Select Colour'];

export const tableLabels: Record<string, { label: string, tone: string }> = {
  ALL: { label: 'all', tone: ToneValue.Info },
  ACTIVE: { label: StatusType.Active, tone: ToneValue.Success },
  DRAFT: { label: StatusType.Draft, tone: ToneValue.Warning },
  ARCHIVED: { label: StatusType.Archived, tone: ToneValue.Critical },
};

export const mimeTypesMap = {
  [FileUploadType.Image]: 'image/*',
  [FileUploadType.Glb]: AcceptedFileType.GLB,
  [FileUploadType.Usdz]: AcceptedFileType.USDZ,
} as const;

export const resourceTypeMap = {
  [FileUploadType.Image]: 'FILE',
  [FileUploadType.Glb]: 'MODEL_3D',
  [FileUploadType.Usdz]: 'MODEL_3D',
} as const;

export const contentTypeMap = {
  [FileUploadType.Image]: 'IMAGE',
  [FileUploadType.Glb]: 'MODEL_3D',
  [FileUploadType.Usdz]: 'MODEL_3D',
} as const;

export const planDetails: Record<PlanType, {
  featuredText?: string;
  features: string[];
  price: number;
  currency: {
    symbol: string;
    code: string;
  }
  period: string;
}> = {
  [PlanType.STARTER_PLAN]: {
    features: [
      "Up to 1 product visualiser",
      "3D & augmented reality product visualiser",
      "3D & augmented reality collection visualiser",
      'With “Powered by ShopXR” branding',
    ],
    price: 0,
    currency: {
      symbol: "$",
      code: 'USD',
    },
    period: "month",
  },
  [PlanType.BASIC_PLAN]: {
    features: [
      "Up to 10 product visualisers",
      "3D & augmented reality product visualiser",
      "3D & augmented reality collection visualiser",
      'With “Powered by ShopXR” branding',
    ],
    price: 6,
    currency: {
      symbol: "$",
      code: 'USD',
    },
    period: "month",
  },
  [PlanType.PRO_PLAN]: {
    featuredText: "Most Popular",
    features: [
      "Up to 50 product visualisers",
      "3D & augmented reality product visualiser",
      "3D & augmented reality collection visualiser",
      'With “Powered by ShopXR” branding',
    ],
    price: 15,
    currency: {
      symbol: "$",
      code: 'USD',
    },
    period: "month",
  },
  [PlanType.ADVANCED_PLAN]: {
    features: [
      "Unlimited product visualisers",
      "3D & augmented reality product visualiser",
      "3D & augmented reality collection visualiser",
      'Remove “Powered by ShopXR” branding',
    ],
    price: 39,
    currency: {
      symbol: "$",
      code: 'USD',
    },
    period: "month",
  },
};

export const EXTENSION_TO_MIME: Record<string, AcceptedFileType> = {
  jpg: AcceptedFileType.JPEG,
  jpeg: AcceptedFileType.JPEG,
  png: AcceptedFileType.PNG,
  webp: AcceptedFileType.WEBP,
  glb: AcceptedFileType.GLB,
  gltf: AcceptedFileType.GLTF,
  usdz: AcceptedFileType.USDZ,
  bin: AcceptedFileType.OCTET_STREAM
};

export const MIME_TO_EXTENSIONS: Record<AcceptedFileType, string[]> = {
  [AcceptedFileType.JPEG]: ["jpg", "jpeg"],
  [AcceptedFileType.PNG]: ["png"],
  [AcceptedFileType.WEBP]: ["webp"],
  [AcceptedFileType.GLB]: ["glb"],
  [AcceptedFileType.GLTF]: ["gltf"],
  [AcceptedFileType.USDZ]: ["usdz"],
  [AcceptedFileType.OCTET_STREAM]: ["bin"],
};

export const SEGMENT_OPTIONS = [
  { label: "Product Visualisers", value: "product-visualisers", path: "/app/product-visualisers" },
  {
    label: "Collection Visualisers",
    value: "collection-visualisers",
    path: "/app/collection-visualisers",
  },
  { label: "Create 3D Models", value: "create-3d-models", path: "/app/create-3d-models" },
  { label: "Plans", value: "plans", path: "/app/plans" },
  { label: "Settings", value: "settings", path: "/app/settings" },
];

export const STATUS_LABELS: Record<number, StatusType> = {
  1: StatusType.Active,
  2: StatusType.Draft,
  3: StatusType.Archived,
  4: StatusType.Disabled,
};

export const STATUS_VALUES: Record<StatusType, number> = {
  [StatusType.Active]: 1,
  [StatusType.Draft]: 2,
  [StatusType.Archived]: 3,
  [StatusType.Disabled]: 4,
};