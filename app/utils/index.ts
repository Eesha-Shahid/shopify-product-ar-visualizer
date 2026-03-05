import { planDetails, tableLabels } from "app/constants";
import { AcceptedFileType, FilterKeys } from "app/constants/enums";
import type { PlanType } from "app/constants/enums";
import type { NewModelFormType, CustomFile } from "app/models";
import z, { ZodSafeParseResult } from "zod";

export type ResponsePayload<T> = {
  data: T;
  message?: string | null;
  status?: number;
  error?: string;
};

export const prepareSuccessResponse = <T>(
  data: T,
  message: string | null = "OK",
  status: number = 200,
) => {
  return Response.json({ message, data }, { status });
};

export const prepareFailedResponse = (
  error: unknown,
  message: string | null,
  status: number = 500,
) => {
  const errorMessage = error instanceof Error ? error.message : String(error);
  return Response.json(
    { message: message ?? getStatusText(status), error: errorMessage },
    { status },
  );
};

export const resolveAll = async (promises: Promise<Response>[]) => {
  const responses = await Promise.all(promises);
  return await Promise.all(responses.map((r) => r.json()));
};

export const getStatusText = (status: number): string => {
  switch (status) {
    case 400:
      return "Bad Request";
    case 401:
      return "Unauthorized";
    case 403:
      return "Forbidden";
    case 404:
      return "Not Found";
    case 500:
      return "Internal Server Error";
    default:
      return "Error";
  }
};

export const capitalize = (s: string) =>
  s
    ? s
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ")
    : "";

export const getToneForLabel = (label: string): string => {
  const found = Object.values(tableLabels).find(
    (option) => option.label === label,
  );
  return found?.tone ?? "info";
};

export const validateNewModelForm = (form: NewModelFormType) => {
  for (const field of Object.keys(form) as (keyof NewModelFormType)[]) {
    const value = form[field];
    if (field === "products") {
      if (Array.isArray(value) && value.length === 0) {
        return {
          valid: false,
          key: field,
          error: `Atleast one product is required!`,
        };
      }
    }
    if (!value || (typeof value === "string" && value.trim() === "")) {
      return {
        valid: false,
        key: field,
        error: `${capitalize(field.replace(/([A-Z])/g, " $1").toLowerCase())} is required!`,
      };
    }
  }
  return { valid: true };
};

export const isEmpty = (value: string | string[]): boolean => {
  return Array.isArray(value) ? value.length === 0 : !value;
};

export const disambiguateLabel = (
  key: string,
  value: string | [number, number],
): string => {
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
};

export const escapeSpecialRegExCharacters = (value: string) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const isValidEmail = (email: string) => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

export const isFileFormatValid = (
  acceptedTypes: AcceptedFileType[],
  file: File,
): boolean => {
  const name = file.name.toLowerCase();
  const invalid3DModel =
    (acceptedTypes.includes(AcceptedFileType.GLB) ||
      acceptedTypes.includes(AcceptedFileType.GLTF)) &&
    !name.endsWith(".glb") &&
    !name.endsWith(".gltf");
  const invalidARModal =
    acceptedTypes.includes(AcceptedFileType.USDZ) && !name.endsWith(".usdz");
  const invalidImage =
    (acceptedTypes.includes(AcceptedFileType.JPEG) ||
      acceptedTypes.includes(AcceptedFileType.PNG) ||
      acceptedTypes.includes(AcceptedFileType.WEBP)) &&
    !name.endsWith(".jpg") &&
    !name.endsWith(".jpeg") &&
    !name.endsWith(".png") &&
    !name.endsWith(".webp");

  if (invalid3DModel || invalidARModal || invalidImage) {
    return false;
  }

  return true;
};

export function getFileUrl(
  file: CustomFile | File | null | undefined,
): string | undefined {
  if (!file) return undefined;

  const url = (file as CustomFile)?.url;

  if (!url) return undefined;

  return url instanceof File
    ? window.URL.createObjectURL(url)
    : (url as string);
}

export const updateState = <T extends object>(
  prevState: T,
  fieldName: string,
  value: unknown,
): T => {
  if (fieldName.includes(".")) {
    const [parent, child] = fieldName.split(".") as [keyof T, string];
    return {
      ...prevState,
      [parent]: {
        ...(prevState[parent] as any),
        [child]: value,
      },
    };
  } else {
    return {
      ...prevState,
      [fieldName]: value,
    } as T;
  }
};

export type ErrorPayload = {
  key: string;
  error: string;
  field?: string;
  index?: number;
};

export const parseError = <T>(
  validation: ZodSafeParseResult<z.infer<T>>,
): ErrorPayload => {
  const issue = validation?.error?.issues[0];
  if (!issue) return { key: "", error: "" };

  const error = issue.message;
  const key = issue.path[0].toString();

  let field: string | undefined;
  let index: number | undefined;

  if (issue.path[0] === "variants" && typeof issue.path[1] === "number") {
    index = issue.path[1] as number;
    field = issue.path[2] as string;
  }

  return { key, error, field, index };
};

export const scrollToError = (field?: string) => {
  if (!field) return;

  const el = document.getElementById(field);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    (el as HTMLElement).focus?.();
  }
};
