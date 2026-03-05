import db from 'app/db.server'
import { prepareFailedResponse, prepareSuccessResponse, resolveAll } from 'app/utils';
import { ConnectedProduct } from '@prisma/client';
import { GET_PRODUCTS_LIST } from './shopify/query';
import { HttpError } from 'app/utils/error';
import { IProduct, IProductVariant } from 'app/models';
import { AdminApiContext } from '@shopify/shopify-app-react-router/server';

const getProductList = async(admin: AdminApiContext, visualiserID?: number): Promise<Response> => {
  try {
    let hasNextPage = true;
    let endCursor: string | null = null;
    const allProducts: any[] = [];

    while (hasNextPage) {
      const [response] = await resolveAll([
        admin.graphql(GET_PRODUCTS_LIST, { variables: { first: 250, after: endCursor } }),
      ]);
      if (response.error) throw new Error(response.error);

      const { nodes, pageInfo } = response.data.products;
      allProducts.push(...nodes.map((node: any) => node));

      hasNextPage = pageInfo.hasNextPage;
      endCursor = pageInfo.endCursor;
    }
  
    let products = allProducts.flatMap(
      (product: { 
        title: string, 
        featuredMedia: { preview: { image: { url: string } } },
        onlineStorePreviewUrl: string,
        variants: { nodes: IProductVariant[] },
        vendor: string
      }) =>
        (product.variants?.nodes ?? []).map((variant: IProductVariant) => ({
          ...variant,
          title: variant.displayName,
          id: Number(String(variant.id).split("/").pop()),
          url: variant.media?.nodes?.[0]?.preview.image?.url ?? product.featuredMedia?.preview?.image?.url,
          onlineStorePreviewUrl: product.onlineStorePreviewUrl,
          vendor: product.vendor
        }))
    );

    if (visualiserID) {
      const [connectedProducts] = await resolveAll([
        getOtherConnectedProducts(visualiserID),
      ]);
      products = products.filter((product: IProduct) =>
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

const getProductVisualiserByProductId = async (productID: string): Promise<Response> => {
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
    const visualiser = data ? data?.productVisualiser : null;
    return prepareSuccessResponse(visualiser, "Connected Product Fetched Successfully")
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
  getProductVisualiserByProductId,
  getOtherConnectedProducts,
  addConnectedProducts,
  deleteConnectedProduct,
  deleteConnectedProducts,
  updateConnectedProducts,
}