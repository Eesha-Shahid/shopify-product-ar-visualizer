import { deleteFromStorage, uploadToStorage } from ".";
import { prepareFailedResponse, prepareSuccessResponse, resolveAll } from "app/utils";
import db from 'app/utils/db.server';
import { HttpError } from "app/utils/error";

// Types
import type { FileUploadType } from "app/constants/enums";
import type { AdminApiContextWithoutRest } from "node_modules/@shopify/shopify-app-remix/dist/ts/server/clients";

const uploadFile = async(admin: AdminApiContextWithoutRest, file: File | null, alt: string, uploadType: FileUploadType) => {
  try {
    if (!file) {
      throw new HttpError('You can not upload an empty file', 400)
    }
    const [ uploadResponse ] = await resolveAll([ uploadToStorage(admin, file, alt, uploadType) ])
    if (uploadResponse.error) {
      throw new Error(uploadResponse.error)
    }

    await db.file.create({
      data: uploadResponse.data
    })
    return prepareSuccessResponse(uploadResponse.data, `File ${file?.name} Uploaded Successfully`)
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, `Failed to Upload File ${file?.name}`)
  }
}

const deleteFiles = async (
  admin: AdminApiContextWithoutRest,
  files: string[],
  options: { deleteFromDb?: boolean; deleteFromStorage?: boolean } = { deleteFromDb: true, deleteFromStorage: true }
): Promise<Response> => {
  try {
    if (files.length === 0) {
      return prepareSuccessResponse(null, "Files Deleted Successfully")
    };
    
    if (options.deleteFromDb) {
      await db.file.deleteMany({
        where: { id: { in: files } }
      });
    }
  
    if (options.deleteFromStorage) {
      const [ result ] = await resolveAll([ deleteFromStorage(admin, files) ]);
      if (result.error) {
        throw new Error(result.error)
      }
    }
    return prepareSuccessResponse(null, "Files Deleted Successfully")
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Delete Files")
  }
};

export {
  uploadFile,
  deleteFiles
}