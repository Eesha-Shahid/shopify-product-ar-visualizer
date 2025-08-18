import db from 'app/utils/db.server'
import { authenticate } from 'app/shopify.server';
import { prepareFailedResponse, prepareSuccessResponse, resolveAll } from 'app/utils';
import { ConnectedProduct } from '@prisma/client';
import { GET_PRODUCTS } from './shopify/query';
import type { Product } from '@shopify/app-bridge-react';
import { HttpError } from 'app/utils/error';

const getProductList = async(request: Request, visualiserID?: number): Promise<Response> => {
  const { admin } = await authenticate.admin(request);

  try {
    const [connectedProducts, productsData] = await resolveAll([
      getOtherConnectedProducts(visualiserID),
      admin.graphql(GET_PRODUCTS, { variables: { first: 250 } }),
    ]);
  
    let products = productsData.data.products.nodes
      .map((product: any) => ({
        ...product,
        thumbnail: product.featuredMedia?.preview?.image?.url,
      }));
  
    if (visualiserID) {
      products = products.filter((product: Product) =>
        !connectedProducts.data.some((connectedProduct: ConnectedProduct) => String(connectedProduct.id) === String(product.id))
      );
    }
    return prepareSuccessResponse(products, "Product List Fetched Successfully")
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Fetch Product List Fetched Successfully")
  }
}

const getOtherConnectedProducts = async(visualiserID?: number): Promise<Response> => {
  try {
    let data: ConnectedProduct[];
    if (visualiserID) {
      data = await db.connectedProduct.findMany({
        where: {
          productVisualiserId: {
            not: visualiserID
          }
        }
      })
    }
    else {
      data = await db.connectedProduct.findMany()
    }
    return prepareSuccessResponse(data, "Other Connected Products Fetched Successfully")
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Fetch Other Connected Products")
  }
}

const getConnectedProducts = async(visualiserID: number): Promise<Response> => {
  try {
    const data = await db.connectedProduct.findMany({
      where: {
        productVisualiserId: visualiserID
      }
    })
    return prepareSuccessResponse(data, "Connected Products Fetched Successfully")
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Fetch Connected Products")
  }
}

const getConnectedProductById = async (productID: string): Promise<Response> => {
  try {
    if (!productID) {
      throw new HttpError("Missing product ID", 400)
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
          }
        }
      }
    }) 
    return prepareSuccessResponse(data, "Connected Product Fetched Successfully")
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status)  
    }
    return prepareFailedResponse(error, "Failed to Fetch Connected Product")
  }
}

const deleteConnectedProduct = async(visualiserID: number, productID: string | null): Promise<Response> => {
  try {
    if (!productID) {
      throw new HttpError("Missing Product ID", 400)
    }
    await db.connectedProduct.delete({
      where: {
        id_productVisualiserId: {
          id: productID,
          productVisualiserId: visualiserID,
        },
      },
    });
    return prepareSuccessResponse(null, "Connected Products Deleted Successfully")
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status)  
    }
    return prepareFailedResponse(error, "Failed to Delete Connected Products")
  }
}

const deleteConnectedProducts = async(visualiserID: number): Promise<Response> => {
  try {
    if (!visualiserID) {
      throw new HttpError("Missing Visualiser ID", 400)
    }
    await db.connectedProduct.deleteMany({
      where: { productVisualiserId: visualiserID }
    });
    return prepareSuccessResponse(null, "Deleted Connected Products Successfully")
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status)  
    }
    return prepareFailedResponse(error, "Failed to Delete Connected Products")
  }
}

const addConnectedProducts = async(visualiserID: number, productIDs: string[]): Promise<Response> => {
  try {
    if (!Array.isArray(productIDs)) {
      throw new HttpError("Invalid Product IDs", 400)
    }

    for (const productId of productIDs) {
      await db.connectedProduct.create({
        data: {
          id: productId,
          productVisualiserId: visualiserID,
        },
      });
    }
    return prepareSuccessResponse(null, "Connected Products Added Successfully")
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status)  
    }
    return prepareFailedResponse(error, "Failed to Add Connected Products")
  }
}

const updateConnectedProducts = async(
  visualiserID: number, 
  newConnections: string[], 
  removedConnections: string[]
): Promise<Response> => {
  try {
    if (!Array.isArray(newConnections) || !Array.isArray(removedConnections)) {
      throw new HttpError("Invalid Form Data", 400)
    }

    for (const productId of newConnections) {
      await db.connectedProduct.create({
        data: {
          id: productId,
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
  
    return prepareSuccessResponse(null, "Connected Products Updated Successfully")
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status)  
    }
    return prepareFailedResponse(error, "Failed to Update Connected Products")
  }
}


export {
  getProductList,
  getConnectedProducts,
  getConnectedProductById,
  getOtherConnectedProducts,
  addConnectedProducts,
  deleteConnectedProduct,
  deleteConnectedProducts,
  updateConnectedProducts,
}