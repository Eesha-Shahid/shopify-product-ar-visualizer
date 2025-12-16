import { redirect } from "@remix-run/node";
import { prepareFailedResponse, prepareSuccessResponse } from "app/utils";
import type { ICollectionVisualiser } from "app/models";
import db from 'app/utils/db.server'
import { PageSettings } from "@prisma/client";
import { HttpError } from "app/utils/error";

const createCollectionVisualier = async(
  collectionVisualiser: Omit<ICollectionVisualiser, 'id' | 'productVisualisers'>,
  connectedVisualisers: number[]
): Promise<Response> => {
  try {
    if (!collectionVisualiser.shop) throw new HttpError("Unauthorized Access", 401);
    if (collectionVisualiser.name === '') {
      throw new HttpError("Visualiser name cannot be empty!", 400)
    }

    const data = await db.collectionVisualiser.create({
      data: {
        name: collectionVisualiser.name,
        shop: collectionVisualiser.shop,
        status: collectionVisualiser.status,
        productVisualisers: {
          create: connectedVisualisers.map((value) => ({
            productVisualiser: {
              connect: {
                id: value,
              },
            },
          }))
        }
      }
    });
    return prepareSuccessResponse(data, "Collection Visualiser created Successfully")
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status)  
    }
    return prepareFailedResponse(error, 'Failed to Create Collection Visualiser')
  }
}

const getCollectionVisualiser = async(shop: string, visualiserID: number | null) => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    if (!visualiserID) {
      throw new HttpError("Missing visualiser ID", 400)
    }
  
    const data = await db.collectionVisualiser.findFirst({
      where: { id: visualiserID, shop: shop },
      include: {
        productVisualisers: true
      },
    });

    return prepareSuccessResponse(data, "Collection Visualiser Fetched Successfully")
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status)  
    }
    return prepareFailedResponse(error, "Failed to Fetch Collection Visualiser")
  }
}

const getAllCollectionVisualisers = async(shop: string): Promise<Response> => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    const data = await db.collectionVisualiser.findMany({
      where: { shop: shop },
      include: {
        productVisualisers: true,
        pages: true
      },
      orderBy: {
        createdAt: "desc",
      }
    })
    const collectionVisualisers = data.map((item) => ({
      ...item,
      status: item.status as string,
      pages: item.pages?.map((page: PageSettings) => ({
        ...page,
        id: Number(page.id)
      }))
    }))
    return prepareSuccessResponse(collectionVisualisers, "Collection Visualisers Fetched Successfully")
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Fetch Collection Visualisers")
  }
}

const deleteCollectionVisualiserbyProductVisualiserID = async(shop: string, visualiserID: number | null) => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    if (!visualiserID) {
      throw new HttpError("Missing visualiser ID", 400)
    }
    await db.collectionVisualisersOnProductVisualisers.deleteMany({
      where: { collectionVisualiserId: visualiserID },
    });
    await db.pageSettings.deleteMany({
      where: { collectionVisualiserId: visualiserID, shop: shop }
    })
    await db.collectionVisualiser.delete({
      where: { id: visualiserID, shop: shop }
    });
    return prepareSuccessResponse(null, "Deleted Collection Visualiser Successfully")
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status)  
    }
    return prepareFailedResponse(error, "Failed to Delete Collection Visualiser")
  }
}

const deleteCollectionVisualisersByProductVisualiserID = async(visualiserID: number | null) => {
  try {
    if (!visualiserID) {
      throw new HttpError("Missing visualiser ID", 400)
    }
    await db.collectionVisualisersOnProductVisualisers.deleteMany({
      where: { productVisualiserId: visualiserID }
    });
    return prepareSuccessResponse(null, "Deleted Collection Visualisers Successfully")
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status)  
    }
    return prepareFailedResponse(error, "Failed to Delete Collection Visualisers")
  }
}

const updateCollectionVisualiser = async(
  collectionVisualiser: Omit<ICollectionVisualiser, 'productVisualisers'>,
  previousIds: number[],
  updateIds: number[]
) => {
  try {
    if (!collectionVisualiser.shop) throw new HttpError("Unauthorized Access", 401);
    const toCreate = updateIds
      .filter(updateId => !updateId || !previousIds.includes(updateId))
      .map((value) => ({
        productVisualiserId: value,
      }));
    
    const toDelete = previousIds
      .filter(previousId => !previousId || !updateIds.includes(previousId))
      .map((value) => ({
        productVisualiserId: value,
      }))
  
    await db.collectionVisualiser.update({
      where: { id: collectionVisualiser.id },
      data: {
        name: collectionVisualiser.name,
        shop: collectionVisualiser.shop,
        status: collectionVisualiser.status,
        productVisualisers: {
          createMany: {
            data: toCreate
          },
          deleteMany: toDelete
        }
      }
    });    
    return prepareSuccessResponse(null, "Updated Collection Visualiser Successfully")
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status)  
    }
    return prepareFailedResponse(error, "Failed to Update Collection Visualiser")
  }
}

export {
  getCollectionVisualiser,
  getAllCollectionVisualisers,
  createCollectionVisualier,
  deleteCollectionVisualiserbyProductVisualiserID,
  deleteCollectionVisualisersByProductVisualiserID,
  updateCollectionVisualiser
}