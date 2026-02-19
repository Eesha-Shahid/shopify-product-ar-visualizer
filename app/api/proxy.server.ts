import {
  resolveAll,
  prepareSuccessResponse,
  prepareFailedResponse,
} from "app/utils";
import db from "app/db.server";
import { getPageSettingsByID, getConnectedProductById } from "app/api";
import { HttpError } from "app/utils/error";

const getVariantsByProductId = async (shop: string, productID: string) => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    if (!productID) {
      throw new HttpError("Missing product ID", 400);
    }
    const connectedProductResponse = await getConnectedProductById(productID);
    const connectedProduct = await connectedProductResponse.json();
    if (!connectedProductResponse.ok) {
      throw new HttpError(connectedProduct.error, connectedProductResponse.status)
    }
    const variants = connectedProduct.data
      ? connectedProduct.data.productVisualiser.variants
      : null;
    return prepareSuccessResponse(
      variants,
      "Product Visualiser Fetched Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Fetch Product Visualiser");
  }
};

const getCollectionVisualiserByPageId = async (
  shop: string,
  pageID: number,
): Promise<Response> => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    if (!pageID) {
      throw new HttpError("Missing page ID", 400);
    }
    const [pagesResponse] = await resolveAll([getPageSettingsByID(shop, pageID)]);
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
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(
      error,
      "Failed to Fetch Collection Visualiser",
    );
  }
};

export { getCollectionVisualiserByPageId, getVariantsByProductId };
