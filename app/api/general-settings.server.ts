import type { GeneralSettings } from "@prisma/client";
import {
  prepareSuccessResponse,
  prepareFailedResponse,
  resolveAll,
} from "app/utils";
import db from "app/db.server";
import { HttpError } from "app/utils/error";
import { getCurrentPlan } from ".";
import { AdminApiContext } from "@shopify/shopify-app-react-router/server";
import { PlanType } from "app/constants/enums";

const getGeneralSettings = async (admin: AdminApiContext, shop: string) => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    const [currentPlan] = await resolveAll([getCurrentPlan(admin)]);
    if (currentPlan.error) throw new Error(currentPlan.error);
    const generalSettings = await db.generalSettings.findFirst({
      where: { shop: shop },
    });
    const displayBranding =
      currentPlan.data !== PlanType.ADVANCED_PLAN || !generalSettings
        ? true
        : generalSettings?.displayBranding;
    return prepareSuccessResponse(
      {
        generalSettings: generalSettings
          ? { ...generalSettings, displayBranding }
          : null,
      },
      "General Settings Fetched Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Fetch General Settings");
  }
};

const createGeneralSettings = async (settings: Omit<GeneralSettings, "id">) => {
  try {
    if (!settings.shop) throw new HttpError("Unauthorized Access", 401);
    const newSettings = await db.generalSettings.create({ data: settings });
    return prepareSuccessResponse(
      newSettings,
      "General Settings Created Successfully",
      201,
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Create General Settings");
  }
};

const updateGeneralSettings = async (
  id: number,
  settings: Partial<GeneralSettings>,
) => {
  try {
    if (!settings.shop) throw new HttpError("Unauthorized Access", 401);
    const updatedSettings = await db.generalSettings.update({
      where: { id },
      data: settings,
    });
    return prepareSuccessResponse(
      updatedSettings,
      "General Settings Updated Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Update General Settings");
  }
};

export { getGeneralSettings, createGeneralSettings, updateGeneralSettings };
