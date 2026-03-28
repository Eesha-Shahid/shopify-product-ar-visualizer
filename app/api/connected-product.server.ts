import db from "app/db.server";
import {
  prepareFailedResponse,
  prepareSuccessResponse,
  resolveAll,
} from "app/utils";
import { ConnectedProduct } from "@prisma/client";
import { HttpError } from "app/utils/error";
import { AdminApiContext } from "@shopify/shopify-app-react-router/server";
import { getProductList } from "./product.server";
import { IProductVariant } from "app/models";

const getAllProducts = async (
  admin: AdminApiContext,
  shop: string,
  visualiserID?: number,
): Promise<Response> => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    const [productsResponse, connectedProductsResponse] = await resolveAll([
      getProductList(admin),
      getConnectedProducts(shop),
    ]);
    if (productsResponse.error) throw new Error(productsResponse.error);
    else if (connectedProductsResponse.error)
      throw new Error(connectedProductsResponse.error);

    const connectedProducts = connectedProductsResponse.data;
    const connectIds = new Set(
      connectedProducts.map((p: ConnectedProduct) => String(p.id)),
    );

    const visualiserProductIds = new Set(
      visualiserID
        ? connectedProducts
            .filter(
              (p: ConnectedProduct) =>
                String(p.productVisualiserId) === String(visualiserID)
            )
            .map((p: ConnectedProduct) => String(p.id))
        : []
    );


    const products = productsResponse.data
      .map((product: IProductVariant) => {
        const productId = String(product.id);

        let disabled = false;
        let status: string | null = null;

        if (visualiserID) {
          const isConnectedToCurrent = visualiserProductIds.has(productId);
          const isConnectedToOthers =
            connectIds.has(productId) && !isConnectedToCurrent;

          if (isConnectedToOthers) {
            disabled = true;
            status = "Linked";
          }
        } else {
          if (connectIds.has(productId)) {
            disabled = true;
            status = "Linked";
          }
        }

        return {
          ...product,
          disabled,
          status,
        };
      })
      .sort((a, b) => Number(b.disabled) - Number(a.disabled));

    return prepareSuccessResponse(products, "All Products Fetched Successfully");
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Fetch All Products");
  }
};

const getOtherConnectedProducts = async (
  shop: string,
  visualiserID?: number,
): Promise<Response> => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    let data: ConnectedProduct[];
    if (visualiserID) {
      data = await db.connectedProduct.findMany({
        where: {
          shop: shop,
          productVisualiserId: {
            not: visualiserID,
          },
        },
      });
    } else {
      data = await db.connectedProduct.findMany();
    }
    return prepareSuccessResponse(
      data,
      "Other Connected Products Fetched Successfully",
    );
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Fetch Other Connected Products",
    );
  }
};

const getConnectedProducts = async (
  shop: string,
  visualiserID?: number,
): Promise<Response> => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    let data: ConnectedProduct[];
    if (visualiserID) {
      data = await db.connectedProduct.findMany({
        where: {
          shop: shop,
          productVisualiserId: visualiserID,
        },
      });
    } else {
      data = await db.connectedProduct.findMany({
        where: { shop: shop },
      });
    }
    return prepareSuccessResponse(
      data,
      "Connected Products Fetched Successfully",
    );
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Fetch Connected Products");
  }
};

const getProductVisualiserByProductId = async (
  productID: string,
): Promise<Response> => {
  try {
    if (!productID) {
      throw new HttpError("Missing product ID", 400);
    }
    const data = await db.connectedProduct.findFirst({
      where: { id: productID },
      include: {
        productVisualiser: {
          include: {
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
    });
    const visualiser = data ? data?.productVisualiser : null;
    return prepareSuccessResponse(
      visualiser,
      "Connected Product Fetched Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Fetch Connected Product");
  }
};

const deleteConnectedProduct = async (
  visualiserID: number,
  productID: string | null,
): Promise<Response> => {
  try {
    if (!productID) {
      throw new HttpError("Missing Product ID", 400);
    }
    await db.connectedProduct.delete({
      where: {
        id_productVisualiserId: {
          id: productID,
          productVisualiserId: visualiserID,
        },
      },
    });
    return prepareSuccessResponse(
      null,
      "Connected Products Deleted Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Delete Connected Products");
  }
};

const deleteConnectedProducts = async (
  visualiserID: number,
): Promise<Response> => {
  try {
    if (!visualiserID) {
      throw new HttpError("Missing Visualiser ID", 400);
    }
    await db.connectedProduct.deleteMany({
      where: { productVisualiserId: visualiserID },
    });
    return prepareSuccessResponse(
      null,
      "Deleted Connected Products Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Delete Connected Products");
  }
};

const addConnectedProducts = async (
  shop: string,
  visualiserID: number,
  productIDs: string[],
): Promise<Response> => {
  try {
    if (!Array.isArray(productIDs)) {
      throw new HttpError("Invalid Product IDs", 400);
    }

    for (const productId of productIDs) {
      await db.connectedProduct.create({
        data: {
          id: productId,
          shop: shop,
          productVisualiserId: visualiserID,
        },
      });
    }
    return prepareSuccessResponse(
      null,
      "Connected Products Added Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Add Connected Products");
  }
};

const updateConnectedProducts = async (
  shop: string,
  visualiserID: number,
  newConnections: string[],
  removedConnections: string[],
): Promise<Response> => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    if (!Array.isArray(newConnections) || !Array.isArray(removedConnections)) {
      throw new HttpError("Invalid Form Data", 400);
    }

    for (const productId of newConnections) {
      await db.connectedProduct.create({
        data: {
          id: productId,
          shop: shop,
          productVisualiserId: visualiserID,
        },
      });
    }

    for (const productId of removedConnections) {
      await db.connectedProduct.delete({
        where: {
          id_productVisualiserId: {
            id: productId,
            productVisualiserId: visualiserID,
          },
        },
      });
    }

    return prepareSuccessResponse(
      null,
      "Connected Products Updated Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Update Connected Products");
  }
};

export {
  getAllProducts,
  getConnectedProducts,
  getProductVisualiserByProductId,
  getOtherConnectedProducts,
  addConnectedProducts,
  deleteConnectedProduct,
  deleteConnectedProducts,
  updateConnectedProducts,
};
