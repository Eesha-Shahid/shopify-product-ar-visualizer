import { planDetails, tableLabels } from "app/constants";
import { FilterKeys } from "app/constants/enums";
import { getExampleNumber } from 'libphonenumber-js';
import metadata from 'libphonenumber-js/metadata.full.json';
import countries from 'world-countries'
import type { PlanType } from "app/constants/enums";
import type { IProductVisualiser, Variant, ConfiguratorFormType, NewModelFormType } from "app/models";
import type { CountryCode, Examples} from 'libphonenumber-js';

export const prepareSuccessResponse = (data: any, message: string, status: number = 200) => {
  return Response.json({ message, data }, { status });
};

export const prepareFailedResponse = (error: unknown, message: string, status: number = 500) => {
  const errorMessage = error instanceof Error ? error.message : String(error);
  return Response.json({ message, error: errorMessage }, { status });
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
        const variant: Variant = value[i];
        if (!variant.name || variant.name.trim() === '') {
          keyString = 'variants';
          errorString = `Name is required!`;
          index = variant.id
          fieldString = 'name'
          break;
        }
        if (!variant.glbFile) {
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
    case 'thumbnail':
      if (typeof value === 'string' || value instanceof File) {
        return {
          valid: true
        }
      }
      return {
        key: 'thumbnail',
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

export const sanitizeVariants = (
  variants: Variant[],
  prefix: string,
  formData: FormData
): Variant[] => {
  variants.forEach((variant, index) => {
    ['glbFile', 'usdzFile', 'iconUrl'].forEach((fileKey) => {
      const file = variant[fileKey as keyof Variant];
      if (file) {
        formData.append(`${prefix}${capitalize(fileKey)}s[${index}]`, file as Blob);
      }
    });
  });

  return variants.map((variant) => ({
    ...variant,
    glbFile: null,
    usdzFile: null,
    iconUrl: null,
  }));
};

export const getAllowedVisualiserCounts = (plan: PlanType) => {
  const firstFeature = planDetails[plan].features[0];
  if (/Unlimited/i.test(firstFeature)) {
    return -1;
  } else {
    const match = firstFeature.match(/Up to (\d+)/i);
    return match ? parseInt(match[1], 10) : null;
  }
}

export const getPhoneNumberLength = (countryCode: string) => {
  try {
    const example = getExampleNumber(countryCode as CountryCode, metadata as unknown as Examples);
    return example ? example.nationalNumber.length : 10;
  } catch (error) {
    return -1;
  }
};

export type CountryOption = {
  label: string;
  value: string;
  countryCode: string;
  country: string;
  phoneLength: number;
};

export const generateCountryOptions = () => {
  return countries
    .filter(country => country.idd?.root && country.idd?.suffixes?.length > 0)
    .map(country => {
      const dialCode = country.idd.root + (country.idd.suffixes[0] || '');
      const phoneLength = getPhoneNumberLength(country.cca2);
      return {
        label: dialCode,
        value: dialCode,
        countryCode: country.cca2,
        country: country.name.common,
        phoneLength: phoneLength
      } as CountryOption;
    })
    .sort((a, b) => a.country.localeCompare(b.country));
};

export const escapeSpecialRegExCharacters = ((value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

export const isValidEmail = (email: string) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
}