import { redirect } from '@remix-run/node';
import { authenticate } from 'app/shopify.server';
import { FileUploadType, StatusType } from 'app/constants/enums';
import db from 'app/utils/db.server'
import type { IProductVisualiser, Variant } from 'app/models';
import type { Product } from '@shopify/app-bridge-react';
import { uploadFIle } from 'app/routes/product.server';

async function getOtherConnectedProducts(visualiserID?: number) {
  if (visualiserID) {
    return await db.connectedProduct.findMany({
      where: {
        productVisualiserId: {
          not: visualiserID
        }
      }
    })
  }
  else {
    return await db.connectedProduct.findMany()
  }
}

async function fetchConnectedProducts(visualiserID: number) {
  return await db.connectedProduct.findMany({
    where: {
      productVisualiserId: visualiserID
    }
  })
}

async function fetchProductList(request: Request, visualiserID?: number) {
  const { admin } = await authenticate.admin(request);

  const GET_PRODUCTS = `
    query GetProducts($first: Int!) {
      products(first: $first) {
        nodes {
          id
          title
          onlineStorePreviewUrl
          vendor
          status
          featuredMedia {
            preview {
              image {
                url
              }
            }
          }
        }
        pageInfo {
          hasNextPage
          endCursor
        }
      }
    }
  `;

  const response: Response = await admin.graphql(GET_PRODUCTS, {
    variables: {
      first: 250,
    },
  });

  const productsRaw = await response.json();
  const productsData = productsRaw.data.products.nodes;

  const connectedProducts = await getOtherConnectedProducts(visualiserID);

  let products = productsData
    .map((product: any) => ({
      ...product,
      thumbnail: product.featuredMedia?.preview?.image?.url,
    }));

  if (visualiserID) {
    products = products.filter((product: Product) =>
      !connectedProducts.some((connectedProduct) => String(connectedProduct.id) === String(product.id))
    );
  }

  return Response.json(products);
}

async function removeConnectedProduct(visualiserID: number, productID: string | null) {
  if (!productID) {
    return Response.json({ error: "Missing product ID" }, { status: 400 });
  }

  await db.connectedProduct.delete({
    where: {
      id_productVisualiserId: {
        id: productID,
        productVisualiserId: visualiserID,
      },
    },
  });

  return Response.json({ status: 200 });
}

async function addConnectedProducts(visualiserID: number, productIDs: string[]) {
  try {
    if (!Array.isArray(productIDs)) {
      throw new Error("Invalid Product IDs");
    }

    for (const productId of productIDs) {
      await db.connectedProduct.create({
        data: {
          id: productId,
          productVisualiserId: visualiserID,
        },
      });
    }

    return Response.json({ status: 200 });
  } catch (error) {
    console.error("Error in addConnectedProducts:", error);
    return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error occurred in addConnectedProducts." },
      { status: 500 }
    );
  }
}

async function updateConnectedProducts(visualiserID: number, newConnections: string[], removedConnections: string[]) {
  if (!Array.isArray(newConnections) || !Array.isArray(removedConnections)) {
    throw new Error("Invalid Form Data");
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

  return Response.json({ status: 200 })
}

async function fetchProductVisualisers() {
  return await db.productVisualiser.findMany({
    where: {
      status: {
        not: StatusType.Disabled
      }
    },
    include: {
      connectedProducts: true,
      variants: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
}

async function fetchProductVisualiser(visualiserID: number) {
  return await db.productVisualiser.findFirst({
    where: { id: visualiserID },
    include: {
      variants: true,
    },
  });
}

async function createProductVisualiser(request: Request, 
  productVisualiser: Omit<IProductVisualiser, 'connectedProducts' | 'id'> 
  & { connectedProducts: string[] }) {
  try {

    console.log("Testing name...")
    if (productVisualiser.name === '') {
      return Response.json(
        { error: "Visualiser name cannot be empty!" },
        { status: 400 }
      );
    }

    // Upload Thumbnail
    console.log("Uploading thumbnail...")
    const thumbnailResponse = await uploadFIle(
      request, 
      productVisualiser.thumbnail as File, 
      `Thumbnail Image`,
      FileUploadType.Image
    );  
    const thumbnailUrl = await thumbnailResponse.json();


    // Upload Variant Files
    const variantsWithUploadedFiles = await Promise.all(
      productVisualiser.variants.map(async (variant) => {
        console.log({ variant })
        let glbUrl: string = "";
        let usdzUrl: string = "";
        let iconUrl: string = "";

        if (variant.glbFile) {
          console.log("Uploading glbfile...")
          const glbResponse = await uploadFIle(
            request,
            variant.glbFile as File,
            `GLB File`,
            FileUploadType.Glb
          );
          glbUrl = await glbResponse.json();
        }

        if (variant.usdzFile) {
          console.log("Uploading usdzfile...")
          const usdzResponse = await uploadFIle(
            request,
            variant.usdzFile as File,
            `USDZ File`,
            FileUploadType.Usdz
          );
          usdzUrl = await usdzResponse.json();
        }

        if (variant.iconUrl) {
          console.log("Uploading icon...")
          const iconResponse = await uploadFIle(
            request,
            variant.iconUrl as File,
            `Icon File`,
            FileUploadType.Image
          );
          iconUrl = await iconResponse.json();
        }

        return {
          name: variant.name,
          iconColour: iconUrl as string ? null : variant.iconColour,
          iconUrl: iconUrl,
          glbFile: glbUrl,
          usdzFile: usdzUrl
        };
      })
    );

    // Create Product Visualiser in DB
    console.log("Creating visualiser...")
    const visualiser = await db.productVisualiser.create({
      data: {
        name: productVisualiser.name,
        metricUnit: productVisualiser.metricUnit,
        imperialUnit: productVisualiser.imperialUnit,
        status: productVisualiser.status,
        thumbnail: thumbnailUrl,
        variants: {
          create: variantsWithUploadedFiles
        }
      }
    });

    console.log("Connecting products...")
    // Add connected products
    await addConnectedProducts(visualiser.id, productVisualiser.connectedProducts);

    return redirect("/app/product-visualisers");
  } catch (error) {
      console.error("Error in createProductVisualiser:", error);

      return Response.json(
      { error: error instanceof Error ? error.message : "Unknown error occurred in addConnectedProducts." },
      { status: 500 }
    );
  }
}

async function updateProductVisualiser(
    request: Request,
    productVisualiser: Omit<IProductVisualiser, 'connectedProducts'>, 
    previousVariants: Variant[]) {

  if (productVisualiser.name === '') {
    return Response.json({ error: 'Visualiser name can not be empty!' },{ status: 400 });
  }

  const previousIds = new Set(previousVariants.map(v => v.id));
  const updatedIds = new Set(productVisualiser.variants.filter(v => v.id).map(v => v.id!));

  if (!Array.isArray(productVisualiser.variants) || !Array.isArray(previousVariants)) {
    throw new Error("Invalid Form Data");
  }

  let thumbnailUrl: string | null = null;
  if (typeof productVisualiser.thumbnail === 'string') {
    thumbnailUrl = productVisualiser.thumbnail
  }
  else {
    console.log("Uploading thumbnail...")
    const thumbnailResponse = await uploadFIle(
      request, 
      productVisualiser.thumbnail as File, 
      `Thumbnail Image`,
      FileUploadType.Image
    );  
    thumbnailUrl = await thumbnailResponse.json();
  }

  const variantsWithFiles = await Promise.all(
    productVisualiser.variants.map(async (variant) => {
      let glbUrl: string | null = null;
      let usdzUrl: string | null = null;
      let iconUrl: string | null = null;

      // GLB File
      if (typeof variant.glbFile === "string") {
        glbUrl = variant.glbFile;
      } else if (variant.glbFile instanceof File) {
        console.log("Uploading GLB file...");
        const glbResponse = await uploadFIle(
          request,
          variant.glbFile,
          "GLB File",
          FileUploadType.Glb
        );
        const uploadedGlb = await glbResponse.json();
        glbUrl = uploadedGlb;
      } else if (variant.glbFile === null) {
        glbUrl = null;
      }

      // USDZ File
      if (typeof variant.usdzFile === "string") {
        usdzUrl = variant.usdzFile;
      } else if (variant.usdzFile instanceof File) {
        console.log("Uploading USDZ file...");
        const usdzResponse = await uploadFIle(
          request,
          variant.usdzFile,
          "USDZ File",
          FileUploadType.Usdz
        );
        const uploadedUsdz = await usdzResponse.json();
        usdzUrl = uploadedUsdz;
      } else if (variant.usdzFile === null) {
        usdzUrl = null;
      }

      // Icon URL
      if (typeof variant.iconUrl === "string") {
        iconUrl = variant.iconUrl;
      } else if (variant.iconUrl instanceof File) {
        console.log("Uploading Icon file...");
        const iconResponse = await uploadFIle(
          request,
          variant.iconUrl,
          "Icon File",
          FileUploadType.Image
        );
        const uploadedIcon = await iconResponse.json();
        iconUrl = uploadedIcon;
      } else if (variant.iconUrl === null) {
        iconUrl = null;
      }

      return {
        ...variant,
        glbFile: glbUrl,
        usdzFile: usdzUrl,
        iconUrl: iconUrl,
      };
    })
  );

  const toCreate = variantsWithFiles
    .filter(v => !v.id || !previousIds.has(v.id))
    .map(v => ({
      name: v.name,
      iconColour: v.iconUrl as string ? null : v.iconColour,
      iconUrl: v.iconUrl as string,
      glbFile: v.glbFile as string,
      usdzFile: v.usdzFile as string,
    }));

  const toUpdate = variantsWithFiles
    .filter(v => v.id && previousIds.has(v.id))
    .map(v => ({
      where: { id: v.id! },
      data: {
        name: v.name,
        iconColour: v.iconColour,
        iconUrl: v.iconUrl as string,
        glbFile: v.glbFile as string,
        usdzFile: v.usdzFile as string,
      },
    }));


  const toDelete = previousVariants
    .filter(v => !updatedIds.has(v.id))
    .map(v => ({ id: v.id }));

  await db.productVisualiser.update({
    where: { id: productVisualiser.id },
    data: {
      name: productVisualiser.name,
      metricUnit: productVisualiser.metricUnit,
      imperialUnit: productVisualiser.imperialUnit,
      status: productVisualiser.status,
      thumbnail: thumbnailUrl as string,
      variants: {
        update: toUpdate,
        create: toCreate,
        delete: toDelete,
      },
    },
  });

  return redirect("/app/product-visualisers");
}

async function deleteProductVisualiser(visualiserID: number | null) {
  if (!visualiserID) {
    return Response.json({ error: "Missing visualiser ID" }, { status: 400 });
  }

  await db.collectionVisualisersOnProductVisualisers.deleteMany({
    where: { productVisualiserId: visualiserID },
  });

  // Delete Connected Products
  await db.connectedProduct.deleteMany({
    where: {
      productVisualiserId: visualiserID,
    },
  });

  // Delete Related Variants
  await db.variant.deleteMany({
    where: {
      productVisualiserId: visualiserID,
    },
  });

  // Now Delete the ProductVisualiser
  await db.productVisualiser.delete({
    where: {
      id: visualiserID,
    },
  });

  return redirect("/app/product-visualisers");
}

async function disableProductVisualisers(removeIds: number[]) {
  try {
    const updated = await db.productVisualiser.updateMany({
      where: {
        id: {
          in: removeIds,
        },
      },
      data: {
        status: StatusType.Disabled,
      },
    });
    return updated;
  } catch (error) {
    console.error("Failed to disable visualisers:", error);
    return Response.json(
      { error: `Failed to disable visualisers:, error`},
      { status: 500 }
    );
  }
}

export {
  getOtherConnectedProducts,
  fetchConnectedProducts,
  fetchProductList,
  removeConnectedProduct,
  addConnectedProducts,
  updateConnectedProducts,
  fetchProductVisualisers,
  fetchProductVisualiser,
  createProductVisualiser,
  updateProductVisualiser,
  deleteProductVisualiser,
  disableProductVisualisers
}