import {
  getCollectionVisualiserByPageId,
  getVariantsByProductId,
  getGeneralSettings,
} from "app/api";

import { BlockHandle } from "app/constants/enums";
import { authenticate } from "app/shopify.server";
import { prepareFailedResponse } from "app/utils";

// Types
import type { LoaderFunction, LoaderFunctionArgs } from "@remix-run/node";

export const loader: LoaderFunction = async ({ request }: LoaderFunctionArgs) => {
  const { session, storefront } = await authenticate.public.appProxy(request);

  if (!session || !storefront) {
    return prepareFailedResponse("You are not authorized", null, 401);
  }

  const url = new URL(request.url);
  const blockID = url.searchParams.get("blockID");
  const type = url.searchParams.get("type");

  if (type === "defaults") {
    return await getGeneralSettings(session.shop);
  }

  if (!blockID) {
    return prepareFailedResponse("Missing Block ID", null, 400);
  }

  const match = Object.values(BlockHandle).find((handle) =>
    blockID.includes(handle),
  );

  switch (match) {
    case BlockHandle.PRODUCT_VISUALISER:
    case BlockHandle.TRIGGER_BUTTON:
      const productID = url.searchParams.get("productID");
      if (!productID) {
        return prepareFailedResponse("Missing Product ID", null, 400);
      }
      return await getVariantsByProductId(session.shop, productID as string);

    case BlockHandle.COLLECTION_VISUALISER:
      const pageID = url.searchParams.get("pageID");
      if (!pageID) {
        return prepareFailedResponse("Missing Page ID", null, 400)    
      }
      return await getCollectionVisualiserByPageId(session.shop, Number(pageID));
    default:
      return prepareFailedResponse("Unknown Block Type", null, 400);
  }
};