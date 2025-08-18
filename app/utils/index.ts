import { planDetails, tableLabels } from "app/constants";
import { AcceptedFileType, FilterKeys } from "app/constants/enums";
import type { PlanType } from "app/constants/enums";
import type { 
  IProductVisualiser, 
  IVariant, 
  ConfiguratorFormType, 
  NewModelFormType, 
  CustomFile
} from "app/models";

export type ResponsePayload<T> = {
  data: T;
  message?: string | null;
  status?: number;
  error?: string;
};

export const prepareSuccessResponse = <T>(
  data: T,
  message: string | null = "OK",
  status: number = 200
) => {
  return Response.json(
    { message, data },
    { status }
  );
};

export const prepareFailedResponse = (error: unknown, message: string | null, status: number = 500) => {
  const errorMessage = error instanceof Error ? error.message : String(error);
  return Response.json({ message: message ?? getStatusText(status), error: errorMessage }, { status });
};

export const resolveAll = async(promises: Promise<Response>[]) => {
  const responses = await Promise.all(promises);
  return await Promise.all(responses.map(r => r.json()));
}


const getStatusText = (status: number): string => {
  switch (status) {
    case 400: return "Bad Request";
    case 401: return "Unauthorized";
    case 403: return "Forbidden";
    case 404: return "Not Found";
    case 500: return "Internal Server Error";
    default: return "Error";
  }
};

export const capitalize = (s: string) =>
  s
    ? s
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
    : '';


export const getToneForLabel = (label: string): string => {
  const found = Object.values(tableLabels).find(option => option.label === label);
  return found?.tone ?? 'info';
};

export const validateVisualiserField = (key: keyof IProductVisualiser, value: any): { valid?: boolean, key?: keyof IProductVisualiser, error?: string, index?: number, field?: string } => {
  switch (key) {
    case 'name':
      if (typeof value === 'string' && value.trim() !== '') {
        return {
          valid: true,
        }
      }
      return {
        key: 'name',
        error: 'Name is required!'
      }
    case 'variants':
      if (!Array.isArray(value) || value.length === 0) {
        return {
          key: 'variants',
          error: 'At least one variant is required!'
        };
      }

      let errorString: string | null = null;
      let keyString: keyof IProductVisualiser | null = null;
      let index: number | null = null;
      let fieldString: string | null = null;

      for (let i = 0; i < value.length; i++) {
        const variant: IVariant = value[i];
        if (!variant.name || variant.name.trim() === '') {
          keyString = 'variants';
          errorString = `Name is required!`;
          index = variant.id
          fieldString = 'name'
          break;
        }
        if (!variant.glbFile?.url) {
          keyString = 'variants';
          errorString = `Glb file is required!`;
          index = variant.id
          fieldString = 'glbFile'
          break;
        }
      }

      if (errorString && keyString && fieldString) {
        return {
          key: keyString,
          error: errorString,
          index: index as number,
          field: fieldString
        }
      }
      
      return { valid: true };
    case 'thumbnailFile':
      if (typeof value.url === 'string' || value.url instanceof File) {
        return {
          valid: true
        }
      }
      return {
        key: 'thumbnailFile',
        error: 'Thumbnail is required!'
      }
    default:
      return { valid: true }
  }
};

export const validateProductVisualiser = (visualiser: IProductVisualiser) => {
  const keys = Object.keys(visualiser) as (keyof IProductVisualiser)[];
  for (const singleKey of keys) {
    const value = visualiser[singleKey];
    const { valid, key, index, field, error } = validateVisualiserField(singleKey, value);
    if (!valid) {
      return { valid: false, key, field, index, error };
    }
  }
  return { valid: true }
};

export const validateConfigForm = (form: ConfiguratorFormType) => {
  for (const field of Object.keys(form) as (keyof ConfiguratorFormType)[]) {
    const value = form[field];
    if (!value || (typeof value === "string" && value.trim() === "")) {
      return {
        valid: false,
        key: field,
        error: `${capitalize(field.replace(/([A-Z])/g, ' $1').toLowerCase())} is required!`
      };
    }
    if (field === "email") {
      if (!isValidEmail(value)) {
        return {
          valid: false,
          key: field,
          error: "Invalid email format."
        };
      }
    }
  }
  return { valid: true };
};

export const validateNewModelForm = (form: NewModelFormType) => {
  for (const field of Object.keys(form) as (keyof NewModelFormType)[]) {
    const value = form[field];
    if (field === 'products') {
      if (Array.isArray(value) && value.length === 0) {
        return {
          valid: false,
          key: field,
          error: `Atleast one product is required!`
        }
      }
    }
    if (!value || (typeof value === "string" && value.trim() === "")) {
      return {
        valid: false,
        key: field,
        error: `${capitalize(field.replace(/([A-Z])/g, ' $1').toLowerCase())} is required!`
      };
    }
  }
  return { valid: true };
}

export const isEmpty = (value: string | string[]): boolean => {
  return Array.isArray(value) ? value.length === 0 : !value;
};

export const disambiguateLabel = (key: string, value: string | [number, number]): string => {
  switch (key) {
    case FilterKeys.NAME:
      return `Name is ${value}`;
    case FilterKeys.STATUS:
      return `Status is ${value}`;
    default:
      return String(value);
  }
};

export const getVisualiserSkuLimit = (plan: PlanType) => {
  const firstFeature = planDetails[plan].features[0];
  if (/Unlimited/i.test(firstFeature)) {
    return -1;
  } else {
    const match = firstFeature.match(/Up to (\d+)/i);
    return match ? parseInt(match[1], 10) : null;
  }
}

export const escapeSpecialRegExCharacters = ((value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

export const isValidEmail = (email: string) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}

export const isFileFormatValid = (acceptedTypes: AcceptedFileType[], file: File): boolean => {
  const name = file.name.toLowerCase();
  const invalid3DModel = (acceptedTypes.includes(AcceptedFileType.GLB) || acceptedTypes.includes(AcceptedFileType.GLTF)) && (!name.endsWith('.glb') && !name.endsWith('.gltf'))
  const invalidARModal = acceptedTypes.includes(AcceptedFileType.USDZ) && !name.endsWith('.usdz')
  const invalidImage = (acceptedTypes.includes(AcceptedFileType.JPEG) || acceptedTypes.includes(AcceptedFileType.PNG)) && (!name.endsWith('.jpg') && !name.endsWith('.jpeg') && !name.endsWith('.png'))

  if (invalid3DModel || invalidARModal || invalidImage) {
    return false;
  }

  return true;
};

export function getFileUrl(file: CustomFile | File | null | undefined): string | undefined {
  if (!file) return undefined;

  // const url = (file as CustomFile)?.url ?? file;
  const url = (file as CustomFile)?.url;

  if (!url) return undefined;

  return url instanceof File
    ? window.URL.createObjectURL(url)
    : (url as string);
}