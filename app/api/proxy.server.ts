import {
  resolveAll,
  prepareSuccessResponse,
  prepareFailedResponse,
} from "app/utils";
import db from "app/utils/db.server";
import { getPageSettingsByID, getConnectedProductById } from "app/api";
import { HttpError } from "app/utils/error";

const getVariantsByProductId = async (productID: string) => {
  try {
    if (!productID) {
      throw new HttpError("Missing product ID", 400);
    }
    const [connectedProduct] = await resolveAll([
      getConnectedProductById(`gid://shopify/Product/${productID}`),
    ]);
    const variants = connectedProduct.data ? connectedProduct.data.productVisualiser.variants : null;
    return prepareSuccessResponse(
      variants,
      "Product Visualiser Fetched Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status)  
    }
    return prepareFailedResponse(error, "Failed to Fetch Product Visualiser");
  }
};

const getCollectionVisualiserByPageId = async (
  pageID: number,
): Promise<Response> => {
  try {
    if (!pageID) {
      throw new HttpError("Missing page ID", 400);
    }
    const [pagesResponse] = await resolveAll([getPageSettingsByID(pageID)]);
    const visualiserID = pagesResponse.data.collectionVisualiser.id;

    if (!visualiserID) {
      return prepareSuccessResponse(
        null,
        "Collection Visualiser Fetched Successfully",
      );
    }

    const res = await db.collectionVisualiser.findFirst({
      where: { id: visualiserID },
      include: {
        productVisualisers: {
          include: {
            productVisualiser: {
              include: {
                thumbnailFile: true,
                variants: {
                  include: {
                    iconFile: true,
                    glbFile: true,
                    usdzFile: true,
                  },
                },
              },
            },
          },
        },
      },
    });
    const collectionVisualiser =
      res && res?.productVisualisers ? res?.productVisualisers : null;
    return prepareSuccessResponse(
      collectionVisualiser,
      "Collection Visualiser Fetched Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status)  
    }
    return prepareFailedResponse(
      error,
      "Failed to Fetch Collection Visualiser",
    );
  }
};

export {
  getCollectionVisualiserByPageId,
  getVariantsByProductId,
};
