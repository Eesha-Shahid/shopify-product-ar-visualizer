
export enum AppTabs {
  PRODUCT_VISUALISERS = "product visualisers",
  COLLECTION_VISUALISERS = "collection visualisers",
  CREATE_3D_MODELS = "create 3d models",
  PLANS = "plans",
  SETTINGS = "settings",
}

export type Unit = MetricUnit | ImperialUnit;

export enum MetricUnit {
  Milimeter = 'mm',
  Centimeter = 'cm',
  Meter = 'm'
}

export enum ImperialUnit {
  Inches = 'inches',
  Feet = 'feet'
}

export enum StatusType {
  Active = 'active',
  Draft = 'draft',
  Archived = 'archived',
  Disabled = 'disabled'
}

export enum IconType {
  UploadImage = 'Upload Image',
  SelectColour = 'Select Colour' 
}

export enum ToneValue {
  Info = "info",
  Success = "success",
  Warning = "warning",
  Critical = "critical",
  Neutral = "neutral",
  Caution = "caution"
}

export enum AcceptedFileType {
  JPEG = 'image/jpeg',
  PNG = 'image/png',
  WEBP = "image/webp",
  GLB = "model/gltf-binary",
  GLTF = "model/gltf+json",
  USDZ = "model/vnd.usdz+zip",
  OCTET_STREAM = "application/octet-stream"
}

export enum FileUploadType {
  Image = 'Image',
  Glb = 'Glb',
  Usdz = 'Usdz'
}

export enum FileUploadStatus {
  FAILED = 'FAILED',
  PROCESSING = 'PROCESSING',
  READY = 'READY',
  UPLOADED = 'UPLOADED'
}

export enum FilterKeys {
  NAME = 'name',
  STATUS = 'status'
}

export enum SortType {
  ASCENDING = 'ascending',
  DESCENDING = 'descending'
}

export enum BlockHandle {
  TRIGGER_BUTTON = "trigger_button",
  PRODUCT_VISUALISER = "product_visualiser",
  COLLECTION_VISUALISER = "collection_visualiser",
  AR_VIEWER = "ar_viewer"
}

export enum PlanType {
  STARTER_PLAN = "Starter Plan",
  BASIC_PLAN = "Basic Plan",
  PRO_PLAN = "Pro Plan",
  ADVANCED_PLAN = "Advanced Plan",
}

export enum StandalonePageType {
  HOME = "home",
}

export enum ButtonVariant {
  Auto = 'auto',
  Primary = 'primary',
  Secondary = 'secondary',
  Tertiary = 'tertiary' 
}

export enum ButtonSlot {
  Primary = 'primary-action',
  Secondary = 'secondary-actions'
}

export enum PageSize {
  Small = 'small',
  Base = 'base',
  Large = 'large'
}