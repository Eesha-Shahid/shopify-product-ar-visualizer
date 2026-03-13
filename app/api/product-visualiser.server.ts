import db from "app/db.server";
import {
  FileUploadType,
  IconType,
  PlanType,
  StatusType,
} from "app/constants/enums";
import { HttpError } from "app/utils/error";
import {
  addConnectedProducts,
  deleteCollectionVisualisersByProductVisualiserID,
  deleteConnectedProducts,
  deleteFiles,
  deleteVariants,
  uploadFile,
} from "app/api";
import {
  prepareSuccessResponse,
  prepareFailedResponse,
  resolveAll,
  getVisualiserSkuLimit,
} from "app/utils";

// Types
import type { CustomFile, IProductVisualiser, IVariant } from "app/models";
import type { Variant } from "@prisma/client";
import { AdminApiContext } from "@shopify/shopify-app-react-router/server";

const getProductVisualisers = async (shop: string): Promise<Response> => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    const data = await db.productVisualiser.findMany({
      where: {
        shop: shop,
        status: {
          not: StatusType.Disabled,
        },
      },
      include: {
        connectedProducts: true,
        thumbnailFile: true,
        variants: {
          include: {
            iconFile: true,
            glbFile: true,
            usdzFile: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return prepareSuccessResponse(
      data,
      "Product Visualisers Fetched Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Fetch Product Visualisers");
  }
};

const getProductVisualiserByID = async (
  shop: string,
  visualiserID: number,
): Promise<Response> => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    const data = await db.productVisualiser.findUnique({
      where: { id: visualiserID, shop: shop },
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
    });
    if (!data) {
      throw new HttpError("Visualiser Not Found", 400);
    }
    return prepareSuccessResponse(
      data,
      "Product Visualiser Fetched Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Fetch Product Visualiser");
  }
};

const createProductVisualiser = async (
  admin: AdminApiContext,
  productVisualiser: Omit<IProductVisualiser, "connectedProducts" | "id"> & {
    connectedProducts: string[];
  },
  currentPlan: PlanType,
): Promise<Response> => {
  try {
    if (!productVisualiser.shop)
      throw new HttpError("Unauthorized Access", 401);

    const [productVisualisers] = await resolveAll([
      getProductVisualisers(productVisualiser.shop),
    ]);
    if (productVisualisers.error) throw new Error(productVisualisers.error);

    const skuLimit = Number(getVisualiserSkuLimit(currentPlan));
    if (skuLimit !== -1 && productVisualisers.data.length >= skuLimit) {
      throw new HttpError(
        "You have reached the limit for product visualisers.",
        400,
      );
    }

    if (productVisualiser.name === "") {
      throw new HttpError("Visualiser name cannot be empty!", 400);
    }

    if (!productVisualiser.thumbnailFile?.url) {
      throw new HttpError("Thumbnail is required!", 400);
    }

    const [uploadedThumbnail] = await resolveAll([
      uploadFile(
        admin,
        productVisualiser.thumbnailFile?.url as File,
        `Thumbnail Image`,
        FileUploadType.Image,
      ),
    ]);
    if (uploadedThumbnail.error) {
      throw new Error(uploadedThumbnail.error);
    }

    const variantsWithUploadedFiles = await Promise.all(
      productVisualiser.variants.map(async (variant) => {
        let uploadedGlb: { id: string; url: string } | null = null;
        let uploadedUsdz: { id: string; url: string } | null = null;
        let uploadedIcon: { id: string; url: string } | null = null;

        if (variant.glbFile?.url) {
          const [glbResponse] = await resolveAll([
            uploadFile(
              admin,
              (variant.glbFile as CustomFile).url as File,
              "GLB File",
              FileUploadType.Glb,
            ),
          ]);

          if (glbResponse.error) {
            throw new Error(glbResponse.error);
          }
          uploadedGlb = glbResponse.data;
        }

        if (variant.usdzFile?.url) {
          const [usdzResponse] = await resolveAll([
            uploadFile(
              admin,
              (variant.usdzFile as CustomFile).url as File,
              "USDZ File",
              FileUploadType.Usdz,
            ),
          ]);
          if (usdzResponse.error) {
            throw new Error(usdzResponse.error);
          }
          uploadedUsdz = usdzResponse.data;
        }

        if (variant.iconFile?.url) {
          const [iconResponse] = await resolveAll([
            uploadFile(
              admin,
              (variant.iconFile as CustomFile).url as File,
              "Icon File",
              FileUploadType.Image,
            ),
          ]);
          if (iconResponse.error) {
            throw new Error(iconResponse.error);
          }
          uploadedIcon = iconResponse.data;
        }

        return {
          name: variant.name,
          iconColour: uploadedIcon ? null : variant.iconColour,
          iconFile: uploadedIcon ? { connect: uploadedIcon } : undefined,
          glbFile: uploadedGlb ? { connect: uploadedGlb } : undefined,
          usdzFile: uploadedUsdz ? { connect: uploadedUsdz } : undefined,
        };
      }) as unknown as Variant[],
    );

    const visualiser = await db.productVisualiser.create({
      data: {
        name: productVisualiser.name,
        shop: productVisualiser.shop,
        metricUnit: productVisualiser.metricUnit,
        imperialUnit: productVisualiser.imperialUnit,
        status: productVisualiser.status,
        thumbnailFile: uploadedThumbnail.data
          ? { connect: uploadedThumbnail.data }
          : undefined,
        variants: { create: variantsWithUploadedFiles },
      },
    });

    const [connectedProducts] = await resolveAll([
      addConnectedProducts(visualiser.id, productVisualiser.connectedProducts),
    ]);
    if (connectedProducts.error) {
      throw new Error(connectedProducts.error);
    }
    return prepareSuccessResponse(
      visualiser,
      "Product Visualiser Created Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }

    return prepareFailedResponse(error, "Failed to Create Product Visualiser");
  }
};

const updateProductVisualiser = async (
  admin: AdminApiContext,
  productVisualiser: Omit<IProductVisualiser, "connectedProducts">,
  previousVisualiser: {
    thumbnailId: string;
    variants: IVariant[];
  },
): Promise<Response> => {
  try {
    if (!productVisualiser.shop)
      throw new HttpError("Unauthorized Access", 401);
    if (!productVisualiser.name || productVisualiser.name === "") {
      throw new HttpError("Visualiser name cannot be empty!", 400);
    }

    if (
      !Array.isArray(productVisualiser.variants) ||
      !Array.isArray(previousVisualiser.variants)
    ) {
      throw new HttpError("Invalid Form Data", 400);
    }

    const previousVariantsMap = new Map(
      previousVisualiser.variants.map((v) => [v.id, v]),
    );

    const previousIds = new Set(previousVisualiser.variants.map((v) => v.id));
    const updatedIds = new Set(
      productVisualiser.variants.filter((v) => v.id).map((v) => v.id!),
    );

    const fileIdsToDelete = new Set<string>();

    /**
     * Upload file only if new File instance
     */
    const uploadIfNeeded = async (
      file: CustomFile | undefined,
      label: string,
      type: FileUploadType,
      previousFileId?: string,
    ) => {
      if (file?.url instanceof File) {
        if (previousFileId) fileIdsToDelete.add(previousFileId);

        const [uploaded] = await resolveAll([
          uploadFile(admin, file.url, label, type),
        ]);
        if (uploaded?.error) throw new Error(uploaded.error);

        return uploaded.data;
      }

      return undefined;
    };

    // ---------------- Thumbnail ----------------
    let thumbnailConnect = { connect: { id: previousVisualiser.thumbnailId } };
    if (productVisualiser.thumbnailFile?.url instanceof File) {
      const [uploaded] = await resolveAll([
        uploadFile(
          admin,
          productVisualiser.thumbnailFile.url,
          "Thumbnail Image",
          FileUploadType.Image,
        ),
      ]);

      if (uploaded?.error) throw new Error(uploaded.error);
      fileIdsToDelete.add(previousVisualiser.thumbnailId);
      thumbnailConnect = { connect: { id: uploaded.data.id } };
    }

    // ---------------- Variants ----------------
    const processedVariants = await Promise.all(
      productVisualiser.variants.map(async (variant) => {
        const previous = variant.id
          ? previousVariantsMap.get(variant.id)
          : undefined;

        const uploadedGlb = await uploadIfNeeded(
          variant.glbFile as CustomFile,
          "GLB file",
          FileUploadType.Glb,
          previous?.glbFile?.id ?? undefined,
        );

        let uploadedUsdz;
        if (variant.usdzFile as CustomFile) {
          uploadedUsdz = await uploadIfNeeded(
            variant.usdzFile as CustomFile,
            "USDZ file",
            FileUploadType.Usdz,
            previous?.usdzFile?.id ?? undefined,
          );
        } else if (previous?.usdzFile?.id) {
          fileIdsToDelete.add(previous?.usdzFile?.id);
        }

        let uploadedIcon;
        if (variant.iconType === IconType.UploadImage) {
          uploadedIcon = await uploadIfNeeded(
            variant.iconFile as CustomFile,
            "Icon file",
            FileUploadType.Image,
            previous?.iconFile?.id ?? undefined,
          );
        } else if (previous?.iconFile?.id) {
          fileIdsToDelete.add(previous?.iconFile?.id);
        }

        return {
          ...variant,
          iconColour:
            variant.iconType === IconType.SelectColour
              ? variant.iconColour
              : null,
          iconFile:
            variant.iconType === IconType.UploadImage
              ? uploadedIcon
                ? { connect: uploadedIcon }
                : previous?.iconFile?.id
                  ? { connect: { id: previous.iconFile.id } }
                  : { disconnect: true }
              : { disconnect: true },
          glbFile: uploadedGlb
            ? { connect: uploadedGlb }
            : variant?.glbFile?.id
              ? { connect: variant.glbFile }
              : undefined,
          usdzFile: uploadedUsdz
            ? { connect: uploadedUsdz }
            : variant?.usdzFile?.id
              ? { connect: variant.usdzFile.id }
              : undefined,
        };
      }),
    );

    // const processedVariants = await Promise.all(
    //   productVisualiser.variants.map(async (variant) => {
    //     const uploaded: Record<"glbFile" | "usdzFile" | "iconFile", any> = {
    //       glbFile: undefined,
    //       usdzFile: undefined,
    //       iconFile: undefined,
    //     };

    //     const fileConfig = [
    //       {
    //         key: "glbFile" as const,
    //         label: "GLB file",
    //         type: FileUploadType.Glb,
    //       },
    //       {
    //         key: "usdzFile" as const,
    //         label: "USDZ file",
    //         type: FileUploadType.Usdz,
    //       },
    //       {
    //         key: "iconFile" as const,
    //         label: "Icon file",
    //         type: FileUploadType.Image,
    //       },
    //     ];

    //     for (const { key, label, type } of fileConfig) {
    //       if (key === "iconFile") {
    //         if (variant.iconType === IconType.UploadImage) {
    //           const fileData = variant[key] as CustomFile;
    //           const previousVariant = previousVisualiser.variants.find(
    //             (item) => variant.id === item.id,
    //           );
    //           // Check if the url is file
    //           if (fileData?.url && fileData.url instanceof File) {
    //             if (previousVariant?.iconFile?.id) {
    //               fileIdsToDelete.push(previousVariant.iconFile.id);
    //             }
    //             const [uploadedIcon] = await resolveAll([
    //               uploadFile(admin, fileData.url as File, label, type),
    //             ]);
    //             if (uploadedIcon.error) {
    //               throw new Error(uploadedIcon.error);
    //             }
    //             uploaded[key] = uploadedIcon.data;
    //           } else {
    //             // No change
    //             uploaded[key] = previousVariant?.iconFile;
    //           }
    //         }
    //       } else {
    //         const fileData = variant[key] as CustomFile;

    //         if (fileData?.url && fileData.url instanceof File) {
    //           if (fileData.id) {
    //             fileIdsToDelete.push(fileData.id);
    //           }
    //           const [uploadedFile] = await resolveAll([
    //             uploadFile(admin, fileData.url as File, label, type),
    //           ]);
    //           if (uploadedFile.error) {
    //             throw new Error(uploadedFile.error);
    //           }
    //           uploaded[key] = uploadedFile.data;
    //         }
    //       }
    //     }

    //     return {
    //       ...variant,
    //       iconColour:
    //         variant.iconType === IconType.SelectColour
    //           ? variant.iconColour
    //           : null,
    //       iconFile:
    //         uploaded.iconFile && uploaded.iconFile.id
    //           ? { connect: uploaded.iconFile }
    //           : { disconnect: true },
    //       glbFile: uploaded.glbFile?.id
    //         ? { connect: uploaded.glbFile }
    //         : variant.glbFile?.id
    //           ? { connect: variant.glbFile }
    //           : undefined,
    //       usdzFile: uploaded.usdzFile?.id
    //         ? { connect: uploaded.usdzFile }
    //         : variant.usdzFile?.id
    //           ? { connect: variant.usdzFile }
    //           : undefined,
    //     };
    //   }),
    // );

    // ---------------- DB Operations ----------------
    const toCreate = processedVariants
      .filter((v) => !v.id || !previousIds.has(v.id))
      .map(({ name, iconColour, iconFile, glbFile, usdzFile }) => ({
        name,
        iconColour,
        iconFile,
        glbFile,
        usdzFile,
      }));

    const toUpdate = processedVariants
      .filter((v) => v.id && previousIds.has(v.id))
      .map(({ id, name, iconColour, iconFile, glbFile, usdzFile }) => ({
        where: { id: id! },
        data: { name, iconColour, iconFile, glbFile, usdzFile },
      }));

    const toDelete = previousVisualiser.variants
      .filter((v) => !updatedIds.has(v.id))
      .map((v) => {
        if (v.glbFile?.id) fileIdsToDelete.add(v.glbFile.id);
        if (v.usdzFile?.id) fileIdsToDelete.add(v.usdzFile.id);
        if (v.iconFile?.id) fileIdsToDelete.add(v.iconFile.id);
        return { id: v.id };
      });

    await db.productVisualiser.update({
      where: { id: productVisualiser.id },
      data: {
        name: productVisualiser.name,
        shop: productVisualiser.shop,
        metricUnit: productVisualiser.metricUnit,
        imperialUnit: productVisualiser.imperialUnit,
        status: productVisualiser.status,
        thumbnailFile: thumbnailConnect,
        variants: {
          update: toUpdate,
          create: toCreate,
          delete: toDelete,
        },
      },
    });

    if (fileIdsToDelete.size) {
      const [deleteResponse] = await resolveAll([
        deleteFiles(admin, Array.from(fileIdsToDelete), {
          deleteFromDb: true,
          deleteFromStorage: true,
        }),
      ]);
      if (deleteResponse.error) {
        throw new Error(deleteResponse.error);
      }
    }
    return prepareSuccessResponse(
      null,
      "Product Visualiser Updated Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Update Product Visualiser");
  }
};

const deleteProductVisualiser = async (
  admin: AdminApiContext,
  shop: string,
  visualiserID: number | null,
): Promise<Response> => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    if (!visualiserID) throw new HttpError("Missing Visualiser ID", 400);

    const [visualiser] = await resolveAll([
      getProductVisualiserByID(shop, visualiserID),
    ]);
    if (visualiser.error) {
      throw new Error(visualiser.error);
    }

    const fileIdsToDelete: string[] = [];
    if (visualiser.data.thumbnailFile?.id)
      fileIdsToDelete.push(visualiser.data.thumbnailFile.id);
    for (const variant of visualiser.data.variants) {
      if (variant.iconFile?.id) fileIdsToDelete.push(variant.iconFile.id);
      if (variant.glbFile?.id) fileIdsToDelete.push(variant.glbFile.id);
      if (variant.usdzFile?.id) fileIdsToDelete.push(variant.usdzFile.id);
    }

    const [deleteColVisResponse, deleteProductResponse, deleteVarResponse] =
      await resolveAll([
        deleteCollectionVisualisersByProductVisualiserID(visualiserID),
        deleteConnectedProducts(visualiserID),
        deleteVariants(visualiserID),
      ]);

    if (deleteColVisResponse.error) {
      throw new Error(deleteColVisResponse.error);
    } else if (deleteProductResponse.error) {
      throw new Error(deleteProductResponse.error);
    } else if (deleteVarResponse.error) {
      throw new Error(deleteVarResponse.error);
    }

    await db.productVisualiser.delete({
      where: { id: visualiserID },
    });

    const [deleteFileResponse] = await resolveAll([
      deleteFiles(admin, fileIdsToDelete),
    ]);
    if (deleteFileResponse.error) {
      throw new Error(deleteFileResponse.error);
    }
    return prepareSuccessResponse(
      null,
      "Product Visualiser Deleted Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Delete Product Visualiser");
  }
};

const disableProductVisualisers = async (
  shop: string,
  removeIds: number[],
): Promise<Response> => {
  try {
    await db.productVisualiser.updateMany({
      where: {
        id: {
          in: removeIds,
        },
        shop: shop,
      },
      data: {
        status: StatusType.Disabled,
      },
    });
    return prepareSuccessResponse(
      null,
      "Disabled Product Visualisers Successfully",
    );
  } catch (error) {
    return prepareFailedResponse(
      error,
      "Failed to Disable Product Visualisers",
    );
  }
};

export {
  getProductVisualisers,
  getProductVisualiserByID,
  createProductVisualiser,
  updateProductVisualiser,
  deleteProductVisualiser,
  disableProductVisualisers,
};
