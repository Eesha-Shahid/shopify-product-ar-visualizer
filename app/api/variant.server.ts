import { prepareFailedResponse, prepareSuccessResponse } from 'app/utils';
import db from 'app/utils/db.server'

const deleteVariants = async(visualiserID: number): Promise<Response> => {
  try {
    await db.variant.deleteMany({
      where: { productVisualiserId: visualiserID }
    });
    return prepareSuccessResponse(null, "Variants Deleted Successfully")
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Delete Variants")
  }
}

export {
  deleteVariants
}