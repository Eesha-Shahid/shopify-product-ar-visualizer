import type { GeneralSettings } from '@prisma/client';
import { prepareSuccessResponse, prepareFailedResponse } from 'app/utils';
import db from 'app/utils/db.server';
import { HttpError } from 'app/utils/error';

const getGeneralSettings = async (shop: string) => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401)
    const generalSettings = await db.generalSettings.findFirst({ where: { shop: shop } });
    return prepareSuccessResponse(generalSettings, 'General Settings Fetched Successfully');
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    } 
    return prepareFailedResponse(error, 'Failed to Fetch General Settings');
  }
};

const createGeneralSettings = async (settings: Omit<GeneralSettings, 'id'>) => {
  try {
    if (!settings.shop) throw new HttpError("Unauthorized Access", 401)
    const newSettings = await db.generalSettings.create({ data: settings });
    return prepareSuccessResponse(newSettings, 'General Settings Created Successfully', 201);
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    } 
    return prepareFailedResponse(error, 'Failed to Create General Settings');
  }
};

const updateGeneralSettings = async (id: number, settings: Partial<GeneralSettings>) => {
  try {
    if (!settings.shop) throw new HttpError("Unauthorized Access", 401)
    const updatedSettings = await db.generalSettings.update({
      where: { id },
      data: settings,
    });
    return prepareSuccessResponse(updatedSettings, 'General Settings Updated Successfully');
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    } 
    return prepareFailedResponse(error, 'Failed to Update General Settings');
  }
};

export {
  getGeneralSettings,
  createGeneralSettings,
  updateGeneralSettings
}