import {
  prepareSuccessResponse,
  prepareFailedResponse,
  capitalize,
  resolveAll,
} from "app/utils";
import { StandalonePageType } from "app/constants/enums";
import { getProductList } from ".";
import db from "../db.server";

// Types
import type { PageSettings } from "@prisma/client";
import { HttpError } from "app/utils/error";
import { AdminApiContext } from "@shopify/shopify-app-react-router/server";
import { IProduct } from "app/models";
import { Product } from "app/components/collection-visualiser/types";

export interface PageItem extends Omit<IProduct, 
  'id' | 'thumbnail' | 'onlineStorePreviewUrl' | 'vendor'> {
  id: number,
  thumbnail?: string;
  disabled?: boolean;
  type: 'page' | 'product'
};

const getPageSettings = async (shop: string): Promise<Response> => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    const pageSettings = await db.pageSettings.findMany({
      where: { shop: shop },
    });
    const data = pageSettings.map((page: PageSettings) => ({
      ...page,
      id: Number(page.id),
      collectionVisualiserId: page.collectionVisualiserId
        ? Number(page.collectionVisualiserId)
        : null,
    }));
    return prepareSuccessResponse(data, "Page Settings Fetched Successfully");
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Fetch Page Settings");
  }
};

const getPageSettingsByID = async (
  shop: string,
  pageID: number,
): Promise<Response> => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    if (!pageID) {
      throw new HttpError("Missing page ID", 400);
    }
    const pageSettings = await db.pageSettings.findFirst({
      where: { id: pageID, shop: shop },
      include: {
        collectionVisualiser: true,
      },
    });
    const data = { ...pageSettings, id: pageID };
    return prepareSuccessResponse(data, "Page Settings Fetched Successfully");
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Fetch Page Settings");
  }
};

const deletePageSettingsByID = async (
  shop: string,
  visualiserID: number,
  pageIDS: number[],
): Promise<Response> => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401);
    if (!visualiserID) throw new HttpError("Missing Visualiser ID", 400);
    if (!Array.isArray(pageIDS)) throw new HttpError("Invalid Page IDs", 400);
    if (pageIDS.length === 0) {
      return prepareSuccessResponse(
        null,
        "Page Settings Deleted Successfully.",
      );
    }
    const data = await db.pageSettings.deleteMany({
      where: {
        id: { in: pageIDS },
        shop: shop,
        collectionVisualiserId: visualiserID,
      },
    });
    return prepareSuccessResponse(data, "Page Settings Deleted Successfully.");
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed To Delete Page Settings.");
  }
};

const getConnectedPages = async (
  admin: AdminApiContext,
  shop: string,
  visualiserID: number,
): Promise<Response> => {
  try {
    const [productsResponse, pagesResponse] = await resolveAll([
      getProductList(admin),
      getPageSettings(shop),
    ]);

    if (productsResponse.error) throw new Error(productsResponse.error);
    else if (pagesResponse.error) throw new Error(pagesResponse.error);
    if (!visualiserID) throw new HttpError("Missing visualiser ID", 400);

    const products: (Omit<Product, 'id'> & { id: number })[] = productsResponse.data;
    const pages: (Omit<PageSettings, 'id'> & { id: number })[] = pagesResponse.data;

    const productGidSet = new Set(products.map((p) => p.id));
    const productPages = pages
      .filter(
        (page) =>
          productGidSet.has(Number(page.id)) &&
          page.collectionVisualiserId === visualiserID,
      )
      .map((page) => {
        const matchedProduct = products.find(
          (prod) => prod.id === Number(page.id),
        );
        return {
          id: page.id,
          title: page.title,
          url: matchedProduct?.url || null,
          disabled: false,
          type: "product" as const,
        };
      });

    const standalonePages = Object.values(StandalonePageType)
      .map((type) => {
        const matched = pages.find(
          (page) =>
            page.title.toLowerCase() === type.toLowerCase() &&
            page.collectionVisualiserId === visualiserID,
        );

        if (!matched) return null;

        return {
          id: matched.id,
          title: matched.title,
          url: null,
          disabled: false,
          type: "page" as const,
        };
      })
      .filter(Boolean);

    const connectedPages = [...standalonePages, ...productPages];
    return prepareSuccessResponse(
      connectedPages,
      "Connected Pages Fetched Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Fetch Connected Pages");
  }
};

const createConnectedPages = async (
  shop: string,
  visualiserID: number,
  pages: PageItem[],
): Promise<Response> => {
  try {
    if (!shop) throw new HttpError("Unauthorized Access", 401)
    if (!visualiserID) throw new HttpError("Missing visualiser ID", 400);

    if (!Array.isArray(pages)) {
      throw new HttpError("Invalid Page Data", 400);
    }

    if (pages.length === 0) {
      return prepareSuccessResponse(
        null,
        "Connected Pages Deleted Successfully",
      );
    }

    const data = await db.pageSettings.createMany({
      data: pages.map((page) => ({
        id: page.id,
        shop: shop,
        title: page.title,
        type: page.type,
        collectionVisualiserId: visualiserID,
      })),
    });
    return prepareSuccessResponse(data, "Connected Pages Created Successfully");
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Create Connected Pages");
  }
};

const deleteConnectedPages = async (
  shop: string,
  visualiserID: number,
  pageIDs: number[],
): Promise<Response> => {
  try {
    const [ response ] = await resolveAll([ deletePageSettingsByID(shop, visualiserID, pageIDs) ]);
    if (response.error) throw new Error(response.error)
    return prepareSuccessResponse(response.data, "Connected Pages Deleted Successfully");
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Delete Connected Pages");
  }
};

const updateConnectedPages = async (
  shop: string, 
  visualiserID: number,
  pages: PageItem[],
): Promise<Response> => {
  try {
    const [allPages] = await resolveAll([getPageSettings(shop)]);
    if (allPages.error) throw new Error(allPages.error);

    if (!visualiserID) {
      throw new HttpError("Missing visualiser ID", 400);
    }

    const updateIds = new Set(pages.map((p) => p.id));
    const previousIds = (allPages.data as PageSettings[])
      .filter((page) => page.collectionVisualiserId === visualiserID)
      .map((page) => Number(page.id));

    const [deleteResponse, createResponse, updatedSettings] = await resolveAll(
      [
        deleteConnectedPages(
          shop,
          visualiserID,
          previousIds.filter((id) => !updateIds.has(id)),
        ),
        createConnectedPages(
          shop,
          visualiserID,
          pages.filter((page) => !previousIds.includes(page.id)),
        ),
        getPageSettings(shop),
      ].filter(Boolean) as Promise<Response>[],
    );

    if (deleteResponse && deleteResponse.error) {
      throw new Error(deleteResponse.error);
    } else if (createResponse && createResponse.error) {
      throw new Error(createResponse.error);
    } else if (updatedSettings.error) {
      throw new Error(updatedSettings.error);
    }

    return prepareSuccessResponse(
      updatedSettings.data,
      "Page Settings Updated Successfully",
    );
  } catch (error) {
    if (error instanceof HttpError) {
      return prepareFailedResponse(error.message, null, error.status);
    }
    return prepareFailedResponse(error, "Failed to Update Page Settings");
  }
};

const getAllPages = async (
  admin: AdminApiContext,
  shop: string,
  visualiserID?: number,
): Promise<Response> => {
  try {
    const [productsResponse, pagesResponse] = await resolveAll([
      getProductList(admin),
      getPageSettings(shop),
    ]);

    if (productsResponse.error) throw new Error(productsResponse.error);
    else if (pagesResponse.error) throw new Error(pagesResponse.error);

    const products: IProduct[] = productsResponse.data;
    const pages: PageSettings[] = pagesResponse.data;

    const productGidSet = new Set(products.map((p) => p.id));
    const pageGids = new Set(pages.map((p) => `gid://shopify/Product/${p.id}`));

    const matchedPages = pages
      .filter((p) => productGidSet.has(Number(p.id)))
      .map((p) => {
        const matchedProduct = products.find(
          (prod) => prod.id === Number(p.id),
        );
        return {
          id: p.id,
          title: p.title,
          url: matchedProduct?.url || null,
          disabled: visualiserID
            ? p.collectionVisualiserId !== visualiserID
            : true,
          type: "product" as const,
        };
      });

    const unmatchedProducts = products
      .filter((p) => !pageGids.has(`gid://shopify/Product/${p.id}`))
      .map((p) => ({
        id: Number(p.id),
        title: p.title,
        url: p.url || null,
        disabled: false,
        type: "product" as const,
      }));

    const standalonePages = Object.values(StandalonePageType).map(
      (type, index) => {
        const matched = pages.find(
          (p) => p.title.toLowerCase() === type.toLowerCase(),
        );

        return matched
          ? {
              id: matched.id,
              title: matched.title,
              url: null,
              disabled: visualiserID
                ? matched.collectionVisualiserId !== visualiserID
                : true,
              type: "page" as const,
            }
          : {
              id: index + 1,
              title: capitalize(type),
              url: null,
              disabled: false,
              type: "page" as const,
            };
      },
    );

    const data = [...standalonePages, ...matchedPages, ...unmatchedProducts];
    return prepareSuccessResponse(data, "All Pages Fetched Successfully");
  } catch (error) {
    return prepareFailedResponse(error, "Failed to Fetch All Pages");
  }
};

export {
  getPageSettings,
  getPageSettingsByID,
  getConnectedPages,
  deleteConnectedPages,
  updateConnectedPages,
  getAllPages,
};
