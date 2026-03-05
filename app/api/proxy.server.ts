import {
  resolveAll,
  prepareSuccessResponse,
  prepareFailedResponse,
} from "app/utils";
import db from "app/db.server";
import { getPageSettingsByID, getProductVisualiserByProductId } from "app/api";
import { HttpError } from "app/utils/error";
import { StatusType } from "app/constants/enums";

const getVariantsByProductId = async (shop: string, productID: string) => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    if (!productID) throw new HttpError("Missing product ID", 400);

    const [visualiserResponse] = await resolveAll([ getProductVisualiserByProductId(productID) ]);

    if (visualiserResponse.error) {
      throw new HttpError(visualiserResponse.error);
    }

    const { data: visualiser } = visualiserResponse;

    const variants =
      visualiser && visualiser.status === StatusType.Active
        ? visualiser.variants
        : [];

    return prepareSuccessResponse(
      variants,
      "Product Visualiser Fetched Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(
      error instanceof Error ? error.message : String(error),
      "Failed to Fetch Product Visualiser",
    );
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
    const pageResponse = await getPageSettingsByID(shop, pageID)
    const pageResult = await pageResponse.json();
    if (pageResult.error) throw new HttpError(pageResult.error, pageResponse.status)
    // const { data: collectionVisualiser } = pageResult;
    const visualiserID = pageResult.data.collectionVisualiser.id;

    if (!visualiserID) {
      return prepareSuccessResponse(
        null,
        "Collection Visualiser Fetched Successfully",
      );
    }

    const res = await db.collectionVisualiser.findFirst({
      where: { id: visualiserID, status: StatusType.Active },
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
