import type { GeneralSettings } from '@prisma/client';
import { prepareSuccessResponse, prepareFailedResponse } from 'app/utils';
import db from 'app/utils/db.server';

const getGeneralSettings = async () => {
  try {
    const generalSettings = await db.generalSettings.findFirst();
    return prepareSuccessResponse(generalSettings, 'General Settings Fetched Successfully');
  } catch (error) {
    return prepareFailedResponse(error, 'Failed to Fetch General Settings');
  }
};

const createGeneralSettings = async (settings: Omit<GeneralSettings, 'id'>) => {
  try {
    const newSettings = await db.generalSettings.create({ data: settings });
    return prepareSuccessResponse(newSettings, 'General Settings Created Successfully', 201);
  } catch (error) {
    return prepareFailedResponse(error, 'Failed to Create General Settings');
  }
};

const updateGeneralSettings = async (id: number, settings: Partial<GeneralSettings>) => {
  try {
    const updatedSettings = await db.generalSettings.update({
      where: { id },
      data: settings,
    });
    return prepareSuccessResponse(updatedSettings, 'General Settings Updated Successfully');
  } catch (error) {
    return prepareFailedResponse(error, 'Failed to Update General Settings');
  }
};

export {
  getGeneralSettings,
  createGeneralSettings,
  updateGeneralSettings
}