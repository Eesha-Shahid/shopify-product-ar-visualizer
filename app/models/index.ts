import type { Product } from "@shopify/app-bridge-react";
import type { GeneralSettings, PageSettings } from "@prisma/client";
import type { 
  IconType,
  ImperialUnit, 
  MetricUnit, 
  PlanType, 
  StatusType, 
  ToneValue , 
} from "app/constants/enums";

export interface IRootData {
  apiKey: string;
  hasActivePayment: boolean;
  currentPlan: PlanType | null;
  generalSettings: GeneralSettings;
}

export type Color = {
  hue: number; 
  brightness: number; 
  saturation: number;
}

export type CustomFile = {
  id: string | null;
  url: File | string | null;
}

export interface IVariant {
 id: number;
 name: string;
 glbFile: CustomFile | null;
 usdzFile?: CustomFile| null;
 iconFile: CustomFile | null;
 iconColour: string;
 iconType: IconType;
}

export type Tone = `${ToneValue}`;

export interface IProductVisualiser {
  id: number;
  name: string;
  shop: string;
  variants: IVariant[];
  metricUnit: MetricUnit;
  imperialUnit: ImperialUnit;
  connectedProducts: string[];
  status: StatusType;
  thumbnailFile: CustomFile | null;
}

export interface ICollectionVisualiser {
  id: number;
  name: string;
  shop: string;
  status: StatusType;
  productVisualisers: IProductVisualiser[];
  pages?: PageSettings[];
}

export interface IGeneralSettings {
  id: number;
  metricUnit: MetricUnit;
  imperialUnit: ImperialUnit;
  decimalUnit: 0 | 1 | 2 | 3;
  buttonBgColor: string;
  buttonTextColour: string;
  displayBranding: boolean;
}

export interface BasicForm {
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  message: string
}

export interface ConfiguratorFormType extends BasicForm {}
export interface NewModelFormType extends BasicForm {
  products: Product[];
}

export interface IProduct {
  id: number;
  title: string;
  url: string | null;
}

export interface IProductVariant {
  id: string;
  displayName: string;
  media: {
    nodes: {
      preview: {
        image: {
          url: string
        }
      }
    }[]
  }
}