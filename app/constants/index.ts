import type { IndexFiltersProps } from "@shopify/polaris";
import { AcceptedFileType, FileUploadType, PlanType, ToneValue } from "./enums";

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
  ACTIVE: { label: 'active', tone: ToneValue.Success },
  DRAFT: { label: 'draft', tone: ToneValue.Warning },
  ARCHIVED: { label: 'archived', tone: ToneValue.Critical },
};

export const SORT_OPTIONS = {
  NAME_ASC: 'name asc',
  NAME_DESC: 'name desc'
} as const;

type SortValue = `${string} ${'asc' | 'desc'}`;

export const sortLabels: IndexFiltersProps['sortOptions'] = [
  {
    label: 'Name',
    directionLabel: 'A-Z',
    value: SORT_OPTIONS.NAME_ASC as unknown as SortValue,
  },
  {
    label: 'Name',
    directionLabel: 'Z-A',
    value: SORT_OPTIONS.NAME_DESC as unknown as SortValue,
  },
];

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
  frequency: string;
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
    frequency: "month",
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
    frequency: "month",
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
    frequency: "month",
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
    frequency: "month",
  },
};