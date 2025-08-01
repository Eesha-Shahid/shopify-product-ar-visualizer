import { prepareSuccessResponse, prepareFailedResponse } from 'app/utils';
import db from '../utils/db.server';

export const getConnectedProductById = async (productID: string) => {
  return await db.connectedProduct.findFirst({
    where: { id: productID },
    include: {
      productVisualiser: {
        include: {
          variants: true
        }
      }
    }
  })
}

export const getVariantsByProductId = async (productID: string) => {
  try {
    const connectedProduct = await getConnectedProductById(`gid://shopify/Product/${productID}`)
    const productVisualiser = connectedProduct?.productVisualiser.variants
    return prepareSuccessResponse(productVisualiser, 'Product Visualiser Fetched Successfully');
  } catch (error) {
    return prepareFailedResponse(error, 'Failed to Fetch Product Visualiser');
  }
}

// export const getCollectionVisualisersByProductId = async (productID: string) => {
//   try {
//     const connectedProduct = await getConnectedProductById(`gid://shopify/Product/${productID}`);
//     const productVisualiser = connectedProduct?.productVisualiser;

//     if (productVisualiser) {
//       const res = await db.collectionVisualiser.findMany({
//         where: {
//           productVisualisers: {
//             some: {
//               productVisualiser: {
//                 id: productVisualiser.id
//               }
//             }
//           }
//         }
//       });

//       return res;
//     }

//     return [];

//   } catch (error) {
//     console.error("Error fetching collection visualisers by product ID:", error);
//     return [];
//   }
// };

export const getProductVisualisersByProductId = async (productID: string) => {
  try {
    const res = await db.collectionVisualiser.findFirst({
      include: {
        productVisualisers: {
          include: {
            productVisualiser: {
              include: {
                variants: true
              }
            }
          }
        }
      }
    })
    return Response.json({ message: "Collection Visualiser Fetched Successfully", data: res?.productVisualisers });
  } catch (error) {
    return Response.json({ error: error, message: "Failed to Fetch Collection Visualiser" });
  }
}