import type { Product } from "@shopify/app-bridge-react";
import type { ImperialUnit, MetricUnit, StatusType, ToneValue } from "app/constants/enums";

export type Color = {
  hue: number; 
  brightness: number; 
  saturation: number;
}

export type Variant = {
 id: number;
 name: string;
 glbFile: File | null | string;
 usdzFile: File | null | string;
 iconUrl: File | null | string;
 iconColour: string;
}

export type Tone = `${ToneValue}`;

export type IProductVisualiser = {
  id: number;
  name: string;
  variants: Variant[];
  metricUnit: MetricUnit;
  imperialUnit: ImperialUnit;
  connectedProducts: { id: string }[];
  status: StatusType;
  thumbnail: File | string | null; 
}

export type ICollectionVisualiser = {
  id: number;
  name: string;
  status: StatusType;
  productVisualisers: IProductVisualiser[];
}

export type GeneralSettings = {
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