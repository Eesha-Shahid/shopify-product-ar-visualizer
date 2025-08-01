import { prepareSuccessResponse, prepareFailedResponse, capitalize } from 'app/utils';
import db from '../utils/db.server';
import { StandalonePageType } from 'app/constants/enums';
import { fetchProductList } from './product-visualiser.server';
import type { PageSettings } from '@prisma/client';
import type { Product } from 'app/components/product-visualiser/ConnectedProducts';
import type { PageItem } from 'app/components/collection-visualiser/connectedPages';

const getPageSettings = async(pageID?: number) => {
  try {
    let serialized;
    if (pageID) {
      const pageSettings = await db.pageSettings.findFirst({
        where: { id: pageID },
        include: {
          collectionVisualiser: true
        }
      })
      serialized = { ...pageSettings, id: pageID }
    }
    else {
      const pageSettings = await db.pageSettings.findMany();
      serialized = pageSettings.map(page => ({
        ...page,
        id: Number(page.id),
        collectionVisualiserId: page.collectionVisualiserId ? Number(page.collectionVisualiserId) : null
      }));
    }
    
    return prepareSuccessResponse(serialized, 'Page Settings Fetched Successfully');
  } catch (error) {
    return prepareFailedResponse(error, 'Failed to Fetch Page Settings');
  }
}

const getConnectedPages = async (request: Request, visualiserID: number) => {
  if (!visualiserID) {
    return Response.json({ error: "Missing visualiser ID" }, { status: 400 });
  }

  try {
    const [productsResponse, pagesResponse] = await Promise.all([
      fetchProductList(request),
      getPageSettings()
    ]);

    const products: Product[] = await productsResponse.json();
    const pages = (await pagesResponse.json()).data;

    const productGidSet = new Set(products.map(p => p.id));
    const productPages = (pages as PageSettings[])
      .filter(page => productGidSet.has(`gid://shopify/Product/${page.id}`) && page.collectionVisualiserId === visualiserID)
      .map(page => {
        const matchedProduct = products.find(prod => prod.id === `gid://shopify/Product/${page.id}`);
        return {
          id: page.id,
          title: page.title,
          thumbnail: matchedProduct?.thumbnail || null,
          disabled: false,
          type: 'product' as const,
        };
      });

    const standalonePages = Object.values(StandalonePageType)
      .map((type) => {
        const matched = (pages as PageSettings[]).find((page) => 
          page.title.toLowerCase() === type.toLowerCase() && 
          page.collectionVisualiserId === visualiserID
        ) 

        if (!matched) return null;

        return {
          id: matched.id,
          title: matched.title,
          thumbnail: null,
          disabled: false,
          type: 'standalone' as const,
        };
      })
      .filter(Boolean);

    const connectedPages = [...standalonePages, ...productPages];
    return prepareSuccessResponse(connectedPages, 'Connected Pages Fetched Successfully'); 
  } catch (error) {
    return prepareFailedResponse(error, 'Failed to Fetch Connected Pages');
  }
}

const updateConnectedPages = async (
  visualiserID: number,
  selectedPages: PageItem[]
) => {
  if (!visualiserID) {
    return Response.json({ error: "Missing visualiser ID" }, { status: 400 });
  }

  try {
    const pageResponse = await getPageSettings();
    const allPages = (await pageResponse.json()).data as PageSettings[];

    const updateIds = selectedPages.map(page => page.id);
    const previousIds = allPages
      .filter(page => page.collectionVisualiserId === visualiserID)
      .map(page => Number(page.id)); 

    const toConnect = selectedPages.filter(page => !previousIds.includes(page.id));
    const toDisconnect = previousIds.filter(id => !updateIds.includes(id));

    if (toDisconnect.length > 0) {
      await db.pageSettings.deleteMany({
        where: {
          id: { in: toDisconnect },
          collectionVisualiserId: visualiserID,
        },
      });
    }

    if (toConnect.length > 0) {
      await db.pageSettings.createMany({
        data: toConnect.map(page => ({
          id: page.id,
          title: page.title,
          type: page.type,
          collectionVisualiserId: visualiserID,
        }))
      });
    }

    const updatedSettings = await db.pageSettings.findMany();
    const safeSettings = updatedSettings.map((setting) => ({
      ...setting,
      id: Number(setting.id),
    }));

    return prepareSuccessResponse(safeSettings, 'Page Settings Updated Successfully');
  } catch (error) {
    return prepareFailedResponse(error, 'Failed to Update Page Settings');
  }
};

const getAllPages = async (request: Request, visualiserID?: number) => {
  try {
    const [productsResponse, pagesResponse] = await Promise.all([
      fetchProductList(request),
      getPageSettings()
    ]);

    const products: Product[] = await productsResponse.json();
    const pages: PageSettings[] = (await pagesResponse.json()).data;

    const productGidSet = new Set(products.map(p => p.id));
    const pageGids = new Set(pages.map(p => `gid://shopify/Product/${p.id}`));

    const matchedPages = pages
      .filter(p => productGidSet.has(`gid://shopify/Product/${p.id}`))
      .map(p => {
        const matchedProduct = products.find(prod => prod.id === `gid://shopify/Product/${p.id}`);
        return {
          id: p.id,
          title: p.title,
          thumbnail: matchedProduct?.thumbnail || null,
          disabled: visualiserID ? p.collectionVisualiserId !== visualiserID : true,
          type: 'product' as const,
        };
      });

    // Unmatched products
    const unmatchedProducts = products
      .filter(p => !pageGids.has(p.id))
      .map(p => ({
        id: Number(p.id.replace('gid://shopify/Product/', '')),
        title: p.title,
        thumbnail: p.thumbnail || null,
        disabled: false,
        type: 'product' as const,
      }));

    // Standalone pages
    const standalonePages = Object.values(StandalonePageType).map((type, index) => {
      const matched = pages.find(p => p.title.toLowerCase() === type.toLowerCase());

      return matched
        ? {
            id: matched.id,
            title: matched.title,
            thumbnail: null,
            disabled: visualiserID ? matched.collectionVisualiserId !== visualiserID : true,
            type: 'standalone' as const,
          }
        : {
            id: index + 1,
            title: capitalize(type),
            thumbnail: null,
            disabled: false,
            type: 'standalone' as const,
          };
    });

    const allPages = [...standalonePages, ...matchedPages, ...unmatchedProducts];

    return prepareSuccessResponse(allPages, 'All Pages Fetched Successfully');
  } catch (error) {
    return prepareFailedResponse(error, 'Failed to Fetch All Pages');
  }
};

const getCollectionVisualiserByPageId = async(pageID: number) => {
  try {
    const pageResponse = await getPageSettings(pageID);
    const pageSettings = (await pageResponse.json()).data;
    const res = await db.collectionVisualiser.findFirst({
      where: { id: pageSettings.collectionVisualiser.id },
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
    return prepareSuccessResponse((res && res?.productVisualisers) ?? null, 'Collection Visualiser Fetched Successfully');
  } catch (error) {
    return prepareFailedResponse(error, 'Failed to Fetch Collection Visualiser');
  }
}

export {
  getPageSettings,
  getConnectedPages,
  updateConnectedPages,
  getAllPages,
  getCollectionVisualiserByPageId
}